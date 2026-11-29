import Stripe from "stripe";
import { Property } from "../Models/propertyModel.js";
import { Booking } from "../Models/bookingModel.js";
import { Coupon } from "../Models/couponModel.js";
import { User } from "../Models/userModel.js";
import { createNotificationInternal } from "./notificationController.js";
import {
  sendMail,
  bookingConfirmationMailGenContent,
  hostBookingNotificationMailGenContent,
  bookingCancellationMailGenContent,
} from "../utils/mail.js";

const getStripeClient = () => {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey || secretKey.includes("your_stripe")) return null;
  return new Stripe(secretKey);
};

// GET /api/v1/rent/user/booking/stripe-config
const getStripeConfig = (req, res) => {
  const publishableKey = process.env.STRIPE_PUBLISHABLE_KEY || "";
  const hasSecret = Boolean(
    process.env.STRIPE_SECRET_KEY && !process.env.STRIPE_SECRET_KEY.includes("your_stripe")
  );
  res.json({
    success: true,
    stripeEnabled: Boolean(hasSecret && publishableKey.startsWith("pk_")),
    publishableKey: publishableKey.startsWith("pk_") ? publishableKey : "",
  });
};

// Helper: Calculate itemized price breakdown server-side
const calculatePriceBreakdown = async (property, nights, couponCode) => {
  const basePrice = property.price * nights;
  const cleaningFee = 300;
  const serviceFee = Math.round(basePrice * 0.05); // 5% service fee
  const taxes = Math.round(basePrice * 0.12); // 12% GST
  const subtotal = basePrice + cleaningFee + serviceFee + taxes;

  let discount = 0;
  let appliedCoupon = null;

  if (couponCode && couponCode.trim()) {
    const cleanCode = couponCode.trim().toUpperCase();
    const coupon = await Coupon.findOne({ code: cleanCode });
    if (coupon) {
      const validity = coupon.isValid(subtotal);
      if (validity.valid) {
        discount = coupon.calculateDiscount(subtotal);
        appliedCoupon = coupon;
      }
    }
  }

  const finalAmount = Math.max(0, subtotal - discount);

  return {
    basePrice,
    cleaningFee,
    serviceFee,
    taxes,
    subtotal,
    discount,
    finalAmount,
    appliedCoupon,
  };
};

// POST /api/v1/rent/user/booking/create-order
// Server creates the order, calculates verified prices, applies coupon if valid
const createOrder = async (req, res) => {
  try {
    const { propertyId, fromDate, toDate, guests, couponCode } = req.body;

    if (!propertyId || !fromDate || !toDate || !guests) {
      return res.status(400).json({
        success: false,
        message: "Please provide propertyId, fromDate, toDate, and guests",
      });
    }

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    if (!property.isActive) {
      return res.status(400).json({
        success: false,
        message: "This property is currently unavailable",
      });
    }

    if (guests > property.maximumGuest) {
      return res.status(400).json({
        success: false,
        message: `Maximum guests allowed: ${property.maximumGuest}`,
      });
    }

    const checkIn = new Date(fromDate);
    const checkOut = new Date(toDate);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
      return res.status(400).json({
        success: false,
        message: "Check-out must be after check-in",
      });
    }

    // Check for date conflicts in currentBookings
    const hasConflict = (property.currentBookings || []).some((booking) => {
      const bStart = new Date(booking.fromDate);
      const bEnd = new Date(booking.toDate);
      return checkIn < bEnd && checkOut > bStart;
    });

    if (hasConflict) {
      return res.status(400).json({
        success: false,
        message: "These dates are already booked by another guest",
      });
    }

    // Check for host blocked dates
    const isBlocked = (property.blockedDates || []).some((block) => {
      const bStart = new Date(block.fromDate);
      const bEnd = new Date(block.toDate);
      return checkIn < bEnd && checkOut > bStart;
    });

    if (isBlocked) {
      return res.status(400).json({
        success: false,
        message: "The host has blocked these dates for maintenance/availability",
      });
    }

    const breakdown = await calculatePriceBreakdown(property, nights, couponCode);
    const stripe = getStripeClient();

    let orderId = "order_" + Date.now();
    let clientSecret = null;
    let paymentIntentId = null;
    let stripeEnabled = false;

    if (stripe) {
      const amountInPaise = Math.max(5000, Math.round(breakdown.finalAmount * 100));
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amountInPaise,
        currency: process.env.STRIPE_CURRENCY || "inr",
        automatic_payment_methods: { enabled: true, allow_redirects: "never" },
        description: `AVANYA Stay: ${property.propertyName} (${nights} night${nights > 1 ? "s" : ""})`,
        metadata: {
          propertyId: String(propertyId),
          userId: String(req.user._id),
          fromDate: String(fromDate),
          toDate: String(toDate),
          guests: String(guests),
          couponCode: breakdown.appliedCoupon ? breakdown.appliedCoupon.code : "",
        },
      });
      orderId = paymentIntent.id;
      paymentIntentId = paymentIntent.id;
      clientSecret = paymentIntent.client_secret;
      stripeEnabled = true;
    }

    res.json({
      success: true,
      message: "Order created successfully",
      stripeEnabled,
      clientSecret,
      paymentIntentId,
      orderId,
      amount: breakdown.finalAmount,
      propertyId,
      propertyName: property.propertyName,
      fromDate,
      toDate,
      guests,
      nights,
      pricePerNight: property.price,
      basePrice: breakdown.basePrice,
      cleaningFee: breakdown.cleaningFee,
      serviceFee: breakdown.serviceFee,
      taxes: breakdown.taxes,
      originalAmount: breakdown.subtotal,
      discount: breakdown.discount,
      couponCode: breakdown.appliedCoupon ? breakdown.appliedCoupon.code : null,
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to create order",
    });
  }
};

// POST /api/v1/rent/user/booking/verify-payment
const verifyPayment = async (req, res) => {
  try {
    const { orderId, paymentIntentId, bookingDetails, couponCode } = req.body;

    if (!orderId || !bookingDetails || !bookingDetails.propertyId) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment verification data",
      });
    }

    const property = await Property.findById(bookingDetails.propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    const checkIn = new Date(bookingDetails.fromDate);
    const checkOut = new Date(bookingDetails.toDate);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid dates",
      });
    }

    // Check duplicate booking
    const existingBooking = await Booking.findOne({
      user: req.user._id,
      property: bookingDetails.propertyId,
      fromDate: checkIn,
      toDate: checkOut,
      status: "confirmed",
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: "You already have a confirmed booking for these dates",
      });
    }

    // Server calculates verified price & discount
    const breakdown = await calculatePriceBreakdown(
      property,
      nights,
      couponCode || bookingDetails.couponCode
    );

    const stripe = getStripeClient();
    let verifiedPaymentId = "pay_" + Date.now();

    if (stripe) {
      const piId =
        paymentIntentId ||
        (typeof orderId === "string" && orderId.startsWith("pi_") ? orderId : null);

      if (!piId) {
        return res.status(400).json({
          success: false,
          message: "Stripe PaymentIntent ID is required for verification",
        });
      }

      const paymentIntent = await stripe.paymentIntents.retrieve(piId);
      if (paymentIntent.status !== "succeeded") {
        return res.status(400).json({
          success: false,
          message: `Stripe payment not completed (status: ${paymentIntent.status})`,
        });
      }

      const expectedPaise = Math.max(5000, Math.round(breakdown.finalAmount * 100));
      if (paymentIntent.amount < expectedPaise) {
        return res.status(400).json({
          success: false,
          message: "Payment amount mismatch detected",
        });
      }

      verifiedPaymentId = paymentIntent.id;
    }

    const paymentId = verifiedPaymentId;
    const invoiceNumber = `HH-INV-${Date.now().toString().slice(-6)}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    // Save booking with all verified fields
    const newBooking = await Booking.create({
      user: req.user._id,
      property: bookingDetails.propertyId,
      price: breakdown.finalAmount,
      originalPrice: breakdown.subtotal,
      discount: breakdown.discount,
      couponCode: breakdown.appliedCoupon ? breakdown.appliedCoupon.code : undefined,
      cleaningFee: breakdown.cleaningFee,
      serviceFee: breakdown.serviceFee,
      taxes: breakdown.taxes,
      invoiceNumber,
      fromDate: checkIn,
      toDate: checkOut,
      guests: bookingDetails.guests,
      numberOfnights: nights,
      paid: true,
      status: "confirmed",
      paymentId,
    });

    // Block these dates on the property
    await Property.findByIdAndUpdate(
      bookingDetails.propertyId,
      {
        $push: {
          currentBookings: {
            bookingId: newBooking._id,
            fromDate: checkIn,
            toDate: checkOut,
            userId: req.user._id,
          },
        },
      },
      { new: true }
    );

    // If coupon used, increment its count
    if (breakdown.appliedCoupon) {
      await Coupon.findByIdAndUpdate(breakdown.appliedCoupon._id, {
        $inc: { usedCount: 1 },
      });
    }

    // Create in-app notification for Guest
    await createNotificationInternal({
      recipient: req.user._id,
      title: "Booking Confirmed! 🎉",
      message: `Your stay at ${property.propertyName} from ${checkIn.toLocaleDateString(
        "en-IN"
      )} is confirmed. Invoice #${invoiceNumber}.`,
      type: "booking_confirmed",
      link: `/user/mybookings/${newBooking._id}`,
      metadata: { bookingId: newBooking._id, propertyId: property._id },
    });

    // Create in-app notification for Host
    if (property.userId) {
      await createNotificationInternal({
        recipient: property.userId,
        sender: req.user._id,
        title: "New Reservation Received! 🏡",
        message: `${req.user.name} booked ${property.propertyName} for ${nights} night(s).`,
        type: "booking_confirmed",
        link: "/accomodation",
        metadata: { bookingId: newBooking._id, propertyId: property._id },
      });

      // Send host email notification
      const hostUser = await User.findById(property.userId);
      if (hostUser && hostUser.email) {
        sendMail({
          email: hostUser.email,
          subject: `New Reservation for ${property.propertyName}`,
          mailGenContent: hostBookingNotificationMailGenContent({
            hostName: hostUser.name,
            guestName: req.user.name,
            propertyName: property.propertyName,
            checkIn,
            checkOut,
            nights,
            guests: bookingDetails.guests,
            payoutAmount: breakdown.basePrice,
          }),
        }).catch((e) => console.error("Host email error:", e.message));
      }
    }

    // Send confirmation email to Guest
    if (req.user.email) {
      sendMail({
        email: req.user.email,
        subject: `AVANYA Booking Confirmation: ${property.propertyName}`,
        mailGenContent: bookingConfirmationMailGenContent({
          guestName: req.user.name,
          propertyName: property.propertyName,
          checkIn,
          checkOut,
          nights,
          guests: bookingDetails.guests,
          totalAmount: breakdown.finalAmount,
          bookingId: newBooking._id,
        }),
      }).catch((e) => console.error("Guest email error:", e.message));
    }

    res.json({
      success: true,
      message: "Payment successful, booking confirmed!",
      paymentId,
      orderId,
      invoiceNumber,
      booking: newBooking,
    });
  } catch (error) {
    console.error("Payment verification error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Payment verification failed",
    });
  }
};

// GET /api/v1/rent/user/booking
const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("property")
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: "success",
      data: {
        bookings,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

// GET /api/v1/rent/user/booking/:bookingId
const getBookingDetails = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.bookingId)
      .populate("property")
      .populate("user", "name email phoneNumber");

    if (!booking) {
      return res.status(404).json({
        status: "fail",
        message: "Booking not found",
      });
    }

    // Check ownership or admin
    const bookingUserId = booking.user._id
      ? booking.user._id.toString()
      : booking.user.toString();

    if (bookingUserId !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({
        status: "fail",
        message: "You do not have permission to view this booking",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        bookings: booking,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

// PATCH /api/v1/rent/user/booking/:bookingId/cancel
// POST /api/v1/rent/user/booking/:bookingId/cancel
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.bookingId).populate("property");

    if (!booking) {
      return res.status(404).json({
        status: "fail",
        message: "Booking not found",
      });
    }

    // Check ownership
    const bookingUserId = booking.user._id
      ? booking.user._id.toString()
      : booking.user.toString();

    if (bookingUserId !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({
        status: "fail",
        message: "You do not have permission to cancel this booking",
      });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({
        status: "fail",
        message: "Booking is already cancelled",
      });
    }

    const checkIn = new Date(booking.fromDate);
    const now = new Date();

    if (checkIn <= now) {
      return res.status(400).json({
        status: "fail",
        message: "Cannot cancel a booking that has already started",
      });
    }

    // Calculate refund based on 48h policy
    const hoursToCheckIn = (checkIn - now) / (1000 * 60 * 60);
    const refundPercentage = hoursToCheckIn >= 48 ? 100 : 50;
    const refundAmount = Math.round((booking.price * refundPercentage) / 100);

    booking.status = "cancelled";
    await booking.save();

    // Release dates on property
    const propId = booking.property._id || booking.property;
    await Property.findByIdAndUpdate(propId, {
      $pull: {
        currentBookings: { bookingId: booking._id },
      },
    });

    const propertyName = booking.property.propertyName || "Accommodation";

    // In-app notification for guest
    await createNotificationInternal({
      recipient: req.user._id,
      title: "Booking Cancelled",
      message: `Your booking for ${propertyName} has been cancelled. Refund of ₹${refundAmount.toLocaleString(
        "en-IN"
      )} (${refundPercentage}%) initiated.`,
      type: "booking_cancelled",
      link: `/user/mybookings/${booking._id}`,
      metadata: { bookingId: booking._id },
    });

    // Notify Host
    if (booking.property.userId) {
      await createNotificationInternal({
        recipient: booking.property.userId,
        sender: req.user._id,
        title: "Guest Cancelled Reservation",
        message: `Booking for ${propertyName} from ${checkIn.toLocaleDateString(
          "en-IN"
        )} has been cancelled. Dates are now open.`,
        type: "booking_cancelled",
        link: "/accomodation",
      });
    }

    // Send cancellation email to guest
    if (req.user.email) {
      sendMail({
        email: req.user.email,
        subject: `Booking Cancelled: ${propertyName}`,
        mailGenContent: bookingCancellationMailGenContent({
          name: req.user.name,
          propertyName,
          checkIn,
          checkOut: booking.toDate,
          refundStatus: `₹${refundAmount.toLocaleString("en-IN")} (${refundPercentage}% refund per policy)`,
          bookingId: booking._id,
        }),
      }).catch((e) => console.error("Cancellation email error:", e.message));
    }

    res.status(200).json({
      status: "success",
      message: `Booking cancelled successfully. ${refundPercentage}% refund (₹${refundAmount.toLocaleString(
        "en-IN"
      )}) processed.`,
      data: {
        booking,
        refundAmount,
        refundPercentage,
      },
    });
  } catch (error) {
    console.error("Cancel booking error:", error);
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

export {
  getStripeConfig,
  getBookingDetails,
  getUserBookings,
  createOrder,
  verifyPayment,
  cancelBooking,
};