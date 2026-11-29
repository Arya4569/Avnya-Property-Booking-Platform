import { User } from "../Models/userModel.js";
import { Property } from "../Models/propertyModel.js";
import { Booking } from "../Models/bookingModel.js";
import { Report } from "../Models/reportModel.js";
import { createNotificationInternal } from "./notificationController.js";

// GET /api/v1/rent/admin/analytics
// Compute real-time analytics from database
const getAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProperties = await Property.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const pendingReports = await Report.countDocuments({ status: "Pending" });
    const pendingHostVerifications = await User.countDocuments({
      isHostVerified: "pending",
    });

    // Total Revenue from paid bookings
    const revenueAgg = await Booking.aggregate([
      { $match: { paid: true, status: { $ne: "cancelled" } } },
      { $group: { _id: null, totalRevenue: { $sum: "$price" } } },
    ]);
    const totalRevenue = revenueAgg.length > 0 ? revenueAgg[0].totalRevenue : 0;

    // Monthly bookings and revenue for last 6 months
    const monthlyStats = await Booking.aggregate([
      { $match: { paid: true, status: { $ne: "cancelled" } } },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          count: { $sum: 1 },
          revenue: { $sum: "$price" },
        },
      },
      { $sort: { "_id.year": -1, "_id.month": -1 } },
      { $limit: 6 },
    ]);

    // Popular destinations based on properties and bookings
    const popularDestinations = await Property.aggregate([
      {
        $group: {
          _id: "$address.city",
          propertyCount: { $sum: 1 },
          avgPrice: { $avg: "$price" },
        },
      },
      { $sort: { propertyCount: -1 } },
      { $limit: 6 },
    ]);

    // Property types breakdown
    const propertyCategories = await Property.aggregate([
      {
        $group: {
          _id: "$propertyType",
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    // Recent 5 bookings
    const recentBookings = await Booking.find()
      .populate("user", "name email")
      .populate("property", "propertyName price address")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      status: "success",
      data: {
        overview: {
          totalUsers,
          totalProperties,
          totalBookings,
          totalRevenue,
          pendingReports,
          pendingHostVerifications,
        },
        monthlyStats,
        popularDestinations,
        propertyCategories,
        recentBookings,
      },
    });
  } catch (error) {
    console.error("Admin analytics error:", error);
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// GET /api/v1/rent/admin/users
// List users for admin inspection
const getAdminUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("name email phoneNumber role isHostVerified createdAt")
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: "success",
      results: users.length,
      data: { users },
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// PATCH /api/v1/rent/admin/verify-property/:id
const verifyProperty = async (req, res) => {
  try {
    const { verificationStatus } = req.body;

    if (!["pending", "verified", "rejected"].includes(verificationStatus)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid verification status",
      });
    }

    const property = await Property.findByIdAndUpdate(
      req.params.id,
      { verificationStatus },
      { new: true }
    );

    if (!property) {
      return res.status(404).json({
        status: "fail",
        message: "Property not found",
      });
    }

    // Send notification to the host
    if (property.userId) {
      await createNotificationInternal({
        recipient: property.userId,
        sender: req.user._id,
        title: `Property Verification ${
          verificationStatus === "verified" ? "Approved" : "Updated"
        }`,
        message: `Your listing "${property.propertyName}" has been marked as ${verificationStatus}.`,
        type:
          verificationStatus === "verified"
            ? "property_approved"
            : "property_rejected",
        link: "/accomodation",
      });
    }

    res.status(200).json({
      status: "success",
      message: `Property status updated to ${verificationStatus}`,
      data: { property },
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// PATCH /api/v1/rent/admin/verify-host/:userId
const verifyHost = async (req, res) => {
  try {
    const { isHostVerified } = req.body;

    if (!["unverified", "pending", "verified", "rejected"].includes(isHostVerified)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid host verification status",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { isHostVerified },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        status: "fail",
        message: "User not found",
      });
    }

    await createNotificationInternal({
      recipient: user._id,
      sender: req.user._id,
      title: `Host Verification ${isHostVerified === "verified" ? "Approved" : "Updated"}`,
      message: `Your host verification status is now: ${isHostVerified}.`,
      type: "verification_status",
      link: "/profile",
    });

    res.status(200).json({
      status: "success",
      message: `Host verification updated to ${isHostVerified}`,
      data: { user },
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

export { getAnalytics, getAdminUsers, verifyProperty, verifyHost };
