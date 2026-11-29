import express from "express";
import {
  getUserNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} from "../controllers/notificationController.js";
import { protect } from "../controllers/authController.js";

const notificationRouter = express.Router();

notificationRouter.use(protect);

notificationRouter.route("/").get(getUserNotifications);
notificationRouter.route("/read-all").patch(markAllAsRead);
notificationRouter.route("/:id/read").patch(markAsRead);
notificationRouter.route("/:id").delete(deleteNotification);

export { notificationRouter };
