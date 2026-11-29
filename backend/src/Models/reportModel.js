import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: [true, "Report must belong to a property"],
      index: true,
    },
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Report must belong to a user"],
    },
    reason: {
      type: String,
      enum: [
        "Fake listing",
        "Incorrect information",
        "Suspicious/scam",
        "Inappropriate content",
        "Other",
      ],
      required: [true, "Please select a reason for reporting"],
    },
    description: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Under Review", "Resolved", "Dismissed"],
      default: "Pending",
      index: true,
    },
    adminNotes: {
      type: String,
      trim: true,
    },
    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    resolvedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

reportSchema.pre(/^find/, function () {
  this.populate({
    path: "property",
    select: "propertyName address images price userId",
  }).populate({
    path: "reporter",
    select: "name email phoneNumber",
  });
});

const Report =
  mongoose.models.Report || mongoose.model("Report", reportSchema);

export { Report };
