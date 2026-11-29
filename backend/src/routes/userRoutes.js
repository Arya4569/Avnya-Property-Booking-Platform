import express from "express";

import {
  check,
  forgotPassword,
  login,
  logout,
  protect,
  resetPassword,
  signup,
  updateMe,
  updatePassword,
} from "../controllers/authController.js";
import { writeDescription } from "../controllers/tripController.js";

import {
  createProperty,
  getUsersProperties,
  updateProperty,
  getHostBookings,
  getHostEarnings,
  blockPropertyDates,
  unblockPropertyDates,
} from "../controllers/propertyController.js";

const router = express.Router();

router.route("/signup").post(signup);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/updateMe").patch(protect, updateMe);
router.route("/updateMyPassword").patch(protect, updatePassword);
router.route("/forgotPassword").post(forgotPassword);
router.route("/resetPassword/:token").patch(resetPassword);
router.route("/me").get(protect, check);
router.route("/generateDescription").post(protect, writeDescription);

router.route("/newAccommodation").post(protect, createProperty);
router.route("/myAccommodation").get(protect, getUsersProperties);
router.route("/updateProperty/:id").patch(protect, updateProperty);
router.route("/hostBookings").get(protect, getHostBookings);
router.route("/host-earnings").get(protect, getHostEarnings);
router.route("/property/:propertyId/block-dates").post(protect, blockPropertyDates);
router.route("/property/:propertyId/block-dates/:blockId").delete(protect, unblockPropertyDates);

export { router };
