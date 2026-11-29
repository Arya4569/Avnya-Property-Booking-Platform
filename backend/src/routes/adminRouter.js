import express from "express";
import {
  getAnalytics,
  getAdminUsers,
  verifyProperty,
  verifyHost,
} from "../controllers/adminController.js";
import { protect, restrictTo } from "../controllers/authController.js";

const adminRouter = express.Router();

adminRouter.use(protect, restrictTo("admin"));

adminRouter.get("/analytics", getAnalytics);
adminRouter.get("/users", getAdminUsers);
adminRouter.patch("/verify-property/:id", verifyProperty);
adminRouter.patch("/verify-host/:userId", verifyHost);

export { adminRouter };
