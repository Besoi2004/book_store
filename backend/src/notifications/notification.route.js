const express = require("express");
const {
  getUserNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  deleteAllNotifications,
  getUnreadCount,
} = require("./notification.controller");
const verifyUserToken = require("../middleware/verifyUserToken");

const router = express.Router();

// Get notifications for a user
router.get("/:email", verifyUserToken, getUserNotifications);

// Get unread count for a user
router.get("/:email/unread/count", verifyUserToken, getUnreadCount);

// Mark notification as read
router.patch("/:id/read", verifyUserToken, markAsRead);

// Mark all notifications as read for a user
router.patch("/:email/read-all", verifyUserToken, markAllAsRead);

// Delete notification
router.delete("/:id", verifyUserToken, deleteNotification);

// Delete all notifications for a user
router.delete("/:email/all", verifyUserToken, deleteAllNotifications);

module.exports = router;
