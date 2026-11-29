import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Notification must have a recipient"],
      index: true,
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    title: {
      type: String,
      required: [true, "Notification title is required"],
    },
    message: {
      type: String,
      required: [true, "Notification message is required"],
    },
    type: {
      type: String,
      enum: [
        "booking_confirmed",
        "payment_successful",
        "booking_cancelled",
        "booking_updated",
        "new_message",
        "review_reminder",
        "property_approved",
        "property_rejected",
        "report_status_updated",
        "system",
      ],
      default: "system",
    },
    link: {
      type: String,
      default: "/user/mybookings",
    },
    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
    metadata: {
      bookingId: { type: mongoose.Schema.Types.ObjectId, ref: "Booking" },
      propertyId: { type: mongoose.Schema.Types.ObjectId, ref: "Property" },
    },
  },
  { timestamps: true }
);

const Notification =
  mongoose.models.Notification ||
  mongoose.model("Notification", notificationSchema);

export { Notification };
