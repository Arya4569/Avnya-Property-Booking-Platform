import express from "express";
import {
  validateCoupon,
  getAllCoupons,
  createCoupon,
  toggleCoupon,
  deleteCoupon,
} from "../controllers/couponController.js";
import { protect, restrictTo } from "../controllers/authController.js";

const couponRouter = express.Router();

// Public/authenticated validation
couponRouter.post("/validate", validateCoupon);

// Admin-only management routes
couponRouter.use(protect, restrictTo("admin"));

couponRouter.route("/").get(getAllCoupons).post(createCoupon);
couponRouter.route("/:id/toggle").patch(toggleCoupon);
couponRouter.route("/:id").delete(deleteCoupon);

export { couponRouter };
