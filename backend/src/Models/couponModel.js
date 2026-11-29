import mongoose from "mongoose";

const couponSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: [true, "Please provide coupon code"],
      unique: true,
      trim: true,
      uppercase: true,
    },
    title: {
      type: String,
      default: "AVANYA Special Discount",
    },
    discountType: {
      type: String,
      enum: ["percentage", "fixed"],
      default: "percentage",
    },
    discountValue: {
      type: Number,
      required: [true, "Please provide discount value"],
      min: [1, "Discount value must be at least 1"],
    },
    minBookingAmount: {
      type: Number,
      default: 0,
    },
    maxDiscount: {
      type: Number,
      default: 5000,
    },
    expiresAt: {
      type: Date,
      required: [true, "Coupon must have an expiration date"],
    },
    usageLimit: {
      type: Number,
      default: 500,
    },
    usedCount: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

couponSchema.methods.isValid = function (bookingAmount) {
  if (!this.isActive) return { valid: false, message: "Coupon is inactive" };
  if (new Date() > new Date(this.expiresAt)) {
    return { valid: false, message: "Coupon has expired" };
  }
  if (this.usedCount >= this.usageLimit) {
    return { valid: false, message: "Coupon usage limit reached" };
  }
  if (bookingAmount < this.minBookingAmount) {
    return {
      valid: false,
      message: `Minimum booking amount of ₹${this.minBookingAmount.toLocaleString(
        "en-IN"
      )} required`,
    };
  }
  return { valid: true };
};

couponSchema.methods.calculateDiscount = function (bookingAmount) {
  let discount = 0;
  if (this.discountType === "percentage") {
    discount = Math.round((bookingAmount * this.discountValue) / 100);
    if (this.maxDiscount && discount > this.maxDiscount) {
      discount = this.maxDiscount;
    }
  } else {
    discount = Math.min(this.discountValue, bookingAmount);
  }
  return discount;
};

const Coupon = mongoose.models.Coupon || mongoose.model("Coupon", couponSchema);

export { Coupon };
