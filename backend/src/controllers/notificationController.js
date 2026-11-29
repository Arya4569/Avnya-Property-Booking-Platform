import { Notification } from "../Models/notificationModel.js";

// Helper to create notifications internally from controllers
export const createNotificationInternal = async ({
  recipient,
  sender,
  title,
  message,
  type = "system",
  link = "/user/mybookings",
  metadata = {},
}) => {
  try {
    if (!recipient) return null;
    const notification = await Notification.create({
      recipient,
      sender,
      title,
      message,
      type,
      link,
      metadata,
    });
    return notification;
  } catch (error) {
    console.error("Failed to create notification:", error);
    return null;
  }
};

// GET /api/v1/rent/notifications
const getUserNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ recipient: req.user._id })
      .sort({ createdAt: -1 })
      .limit(40);

    const unreadCount = await Notification.countDocuments({
      recipient: req.user._id,
      isRead: false,
    });

    res.status(200).json({
      status: "success",
      unreadCount,
      data: { notifications },
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// PATCH /api/v1/rent/notifications/:id/read
const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, recipient: req.user._id },
      { isRead: true },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({
        status: "fail",
        message: "Notification not found",
      });
    }

    const unreadCount = await Notification.countDocuments({
      recipient: req.user._id,
      isRead: false,
    });

    res.status(200).json({
      status: "success",
      unreadCount,
      data: { notification },
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// PATCH /api/v1/rent/notifications/read-all
const markAllAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { recipient: req.user._id, isRead: false },
      { $set: { isRead: true } }
    );

    res.status(200).json({
      status: "success",
      message: "All notifications marked as read",
      unreadCount: 0,
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// DELETE /api/v1/rent/notifications/:id
const deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findOneAndDelete({
      _id: req.params.id,
      recipient: req.user._id,
    });

    if (!notification) {
      return res.status(404).json({
        status: "fail",
        message: "Notification not found",
      });
    }

    res.status(200).json({
      status: "success",
      message: "Notification deleted",
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

export {
  getUserNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
};
