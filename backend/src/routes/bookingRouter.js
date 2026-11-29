import express from "express";
const bookingRouter = express.Router();

import {
    getStripeConfig, getBookingDetails, getUserBookings, createOrder, verifyPayment, cancelBooking
} from "../controllers/bookingController.js"

import { protect } from "../controllers/authController.js"

bookingRouter.get("/stripe-config", getStripeConfig);
bookingRouter.get("/", protect, getUserBookings);
bookingRouter.get("/:bookingId", protect, getBookingDetails);
bookingRouter.post("/create-order", protect, createOrder);
bookingRouter.post("/verify-payment", protect, verifyPayment);
bookingRouter.patch("/:bookingId/cancel", protect, cancelBooking);

export { bookingRouter };