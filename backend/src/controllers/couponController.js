import { Coupon } from "../Models/couponModel.js";

// Validate coupon code against booking amount
const validateCoupon = async (req, res) => {
  try {
    const { code, bookingAmount } = req.body;

    if (!code || !code.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a coupon code",
      });
    }

    if (!bookingAmount || bookingAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking amount",
      });
    }

    const cleanCode = code.trim().toUpperCase();
    const coupon = await Coupon.findOne({ code: cleanCode });

    if (!coupon) {
      return res.status(404).json({
        success: false,
        message: "Coupon code not found",
      });
    }

    const validity = coupon.isValid(bookingAmount);
    if (!validity.valid) {
      return res.status(400).json({
        success: false,
        message: validity.message,
      });
    }

    const discount = coupon.calculateDiscount(bookingAmount);
    const finalAmount = Math.max(0, bookingAmount - discount);

    res.status(200).json({
      success: true,
      message: `Coupon "${coupon.code}" applied! You save ₹${discount.toLocaleString("en-IN")}`,
      data: {
        code: coupon.code,
        title: coupon.title,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        discount,
        originalAmount: bookingAmount,
        finalAmount,
      },
    });
  } catch (error) {
    console.error("Error validating coupon:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to validate coupon",
    });
  }
};

// Admin: Get all coupons
const getAllCoupons = async (req, res) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.status(200).json({
      status: "success",
      results: coupons.length,
      data: { coupons },
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// Admin: Create new coupon
const createCoupon = async (req, res) => {
  try {
    const {
      code,
      title,
      discountType,
      discountValue,
      minBookingAmount,
      maxDiscount,
      expiresAt,
      usageLimit,
    } = req.body;

    if (!code || !discountValue || !expiresAt) {
      return res.status(400).json({
        status: "fail",
        message: "Please provide code, discountValue, and expiresAt",
      });
    }

    const coupon = await Coupon.create({
      code: code.trim().toUpperCase(),
      title,
      discountType: discountType || "percentage",
      discountValue: Number(discountValue),
      minBookingAmount: Number(minBookingAmount) || 0,
      maxDiscount: Number(maxDiscount) || 5000,
      expiresAt: new Date(expiresAt),
      usageLimit: Number(usageLimit) || 500,
      createdBy: req.user._id,
    });

    res.status(201).json({
      status: "success",
      message: "Coupon created successfully",
      data: { coupon },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        status: "fail",
        message: "A coupon with this code already exists",
      });
    }
    res.status(400).json({ status: "fail", message: error.message });
  }
};

// Admin: Toggle active status
const toggleCoupon = async (req, res) => {
  try {
    const coupon = await Coupon.findById(req.params.id);
    if (!coupon) {
      return res.status(404).json({
        status: "fail",
        message: "Coupon not found",
      });
    }

    coupon.isActive = !coupon.isActive;
    await coupon.save();

    res.status(200).json({
      status: "success",
      message: `Coupon is now ${coupon.isActive ? "active" : "inactive"}`,
      data: { coupon },
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// Admin: Delete coupon
const deleteCoupon = async (req, res) => {
  try {
    const coupon = await Coupon.findByIdAndDelete(req.params.id);
    if (!coupon) {
      return res.status(404).json({
        status: "fail",
        message: "Coupon not found",
      });
    }
    res.status(200).json({
      status: "success",
      message: "Coupon deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

export {
  validateCoupon,
  getAllCoupons,
  createCoupon,
  toggleCoupon,
  deleteCoupon,
};
