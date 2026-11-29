import { Property } from "../Models/propertyModel.js";
import { APIFeatures } from "../utils/APIFeatures.js";
import imagekit from "../utils/ImagekitIO.js";

// get all properties (with filtering, search, pagination, and sorting)
const getProperties = async (req, res) => {
  try {
    const features = new APIFeatures(Property.find({ isActive: true }), req.query)
      .filter()
      .search()
      .sort()
      .paginate();

    const allProperties = await Property.countDocuments({ isActive: true });

    const doc = await features.query;

    res.status(200).json({
      status: "success",
      no_of_responses: doc.length,
      all_properties: allProperties,
      data: doc,
    });
  } catch (error) {
    console.error("Error searching properties: ", error);
    res.status(500).json({ status: "fail", message: "Internal server error" });
  }
};

// get property by id
const getProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate({
      path: "userId",
      select: "name avatar createdAt",
    });

    if (!property) {
      return res.status(404).json({
        status: "fail",
        message: "Property not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: property,
    });
  } catch (error) {
    // Handle invalid ObjectId format
    if (error.name === "CastError") {
      return res.status(404).json({
        status: "fail",
        message: "Property not found",
      });
    }
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

// CREATE A PROPERTY
const createProperty = async (req, res) => {
  try {
    const {
      propertyName,
      description,
      propertyType,
      roomType,
      extraInfo,
      address,
      amenities,
      checkInTime,
      checkOutTime,
      maximumGuest,
      bedrooms,
      bathrooms,
      price,
      images,
    } = req.body;

    const uploadedImages = [];

    for (const image of images) {
      const result = await imagekit.upload({
        file: image.url,
        fileName: `property_${Date.now()}.jpg`,
        folder: "property_images",
      });

      uploadedImages.push({ url: result.url, public_id: result.fileId });
    }

    const property = await Property.create({
      propertyName,
      description,
      propertyType,
      roomType,
      extraInfo,
      address,
      amenities,
      checkInTime,
      checkOutTime,
      maximumGuest,
      bedrooms,
      bathrooms,
      price,
      images: uploadedImages,
      userId: req.user.id,
    });

    res.status(201).json({ status: "success", data: { data: property } });
  } catch (error) {
    console.error("Error creating property", error);
    res.status(400).json({ status: "fail", message: error.message });
  }
};

// GET MY PROPERTIES
const getUsersProperties = async (req, res) => {
  try {
    const userId = req.user._id;
    const property = await Property.find({ userId });
    res.status(200).json({
      status: "success",
      data: property,
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// UPDATE PROPERTY
const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        status: "fail",
        message: "Property not found",
      });
    }

    // Ownership check
    if (property.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: "fail",
        message: "You do not have permission to update this property",
      });
    }

    const allowedFields = [
      "propertyName",
      "description",
      "extraInfo",
      "propertyType",
      "roomType",
      "maximumGuest",
      "bedrooms",
      "bathrooms",
      "amenities",
      "price",
      "address",
      "checkInTime",
      "checkOutTime",
      "isActive",
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const updated = await Property.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ status: "success", data: updated });
  } catch (error) {
    res.status(400).json({ status: "fail", message: error.message });
  }
};

// GET HOST BOOKINGS (bookings for properties the host owns)
const getHostBookings = async (req, res) => {
  try {
    const userProperties = await Property.find({ userId: req.user._id }).select("_id");
    const propertyIds = userProperties.map((p) => p._id);

    const { Booking } = await import("../Models/bookingModel.js");
    const bookings = await Booking.find({
      property: { $in: propertyIds },
    })
      .populate("property", "propertyName price address images")
      .populate("user", "name email phoneNumber")
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: "success",
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// GET HOST EARNINGS (revenue analytics)
const getHostEarnings = async (req, res) => {
  try {
    const userProperties = await Property.find({ userId: req.user._id }).select("_id propertyName price");
    const propertyIds = userProperties.map((p) => p._id);

    const { Booking } = await import("../Models/bookingModel.js");
    const bookings = await Booking.find({
      property: { $in: propertyIds },
      paymentStatus: { $in: ["paid", "completed", "success"] },
    })
      .populate("property", "propertyName price address images")
      .populate("user", "name email phoneNumber")
      .sort({ createdAt: -1 });

    const now = new Date();
    let totalEarnings = 0;
    let pendingEarnings = 0;
    let completedEarnings = 0;
    const monthlyMap = {};

    bookings.forEach((b) => {
      const netAmount = Math.round((b.totalAmount || b.price || 0) * 0.9); // 10% platform commission
      totalEarnings += netAmount;

      const checkOut = new Date(b.toDate);
      if (checkOut > now) {
        pendingEarnings += netAmount;
      } else {
        completedEarnings += netAmount;
      }

      const monthYear = new Date(b.createdAt).toLocaleString("en-US", {
        month: "short",
        year: "numeric",
      });
      monthlyMap[monthYear] = (monthlyMap[monthYear] || 0) + netAmount;
    });

    const monthlyBreakdown = Object.keys(monthlyMap).map((m) => ({
      month: m,
      amount: monthlyMap[m],
    }));

    res.status(200).json({
      status: "success",
      data: {
        totalEarnings,
        pendingEarnings,
        completedEarnings,
        totalBookings: bookings.length,
        monthlyBreakdown,
        bookings,
      },
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// BLOCK DATES ON PROPERTY CALENDAR
const blockPropertyDates = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const { fromDate, toDate, reason } = req.body;

    if (!fromDate || !toDate) {
      return res.status(400).json({
        status: "fail",
        message: "Please provide fromDate and toDate",
      });
    }

    const property = await Property.findOne({ _id: propertyId, userId: req.user._id });
    if (!property) {
      return res.status(404).json({
        status: "fail",
        message: "Property not found or unauthorized",
      });
    }

    property.blockedDates.push({
      fromDate: new Date(fromDate),
      toDate: new Date(toDate),
      reason: reason || "Host blocked",
    });

    await property.save();

    res.status(200).json({
      status: "success",
      message: "Dates blocked successfully",
      data: property.blockedDates,
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// UNBLOCK DATES ON PROPERTY CALENDAR
const unblockPropertyDates = async (req, res) => {
  try {
    const { propertyId, blockId } = req.params;

    const property = await Property.findOne({ _id: propertyId, userId: req.user._id });
    if (!property) {
      return res.status(404).json({
        status: "fail",
        message: "Property not found or unauthorized",
      });
    }

    property.blockedDates = property.blockedDates.filter(
      (b) => b._id.toString() !== blockId
    );

    await property.save();

    res.status(200).json({
      status: "success",
      message: "Dates unblocked successfully",
      data: property.blockedDates,
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

export {
  getProperties,
  getProperty,
  createProperty,
  getUsersProperties,
  updateProperty,
  getHostBookings,
  getHostEarnings,
  blockPropertyDates,
  unblockPropertyDates,
};