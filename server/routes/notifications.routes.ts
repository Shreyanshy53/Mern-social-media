import { Router } from "express";
import { Notification } from "../models/Notification";
import { authenticateToken, AuthRequest } from "../middleware/auth";

const router = Router();

// Get all notifications
router.get("/", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const notifications = await Notification.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50)
      .populate("fromUserId", "username fullName avatar");

    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: "Failed to get notifications" });
  }
});

// Mark notification as read
router.patch("/:notificationId/read", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const notification = await Notification.findById(req.params.notificationId);

    if (!notification) {
      return res.status(404).json({ message: "Notification not found" });
    }

    if (notification.userId.toString() !== req.userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    notification.isRead = true;
    await notification.save();

    res.json(notification);
  } catch (error) {
    res.status(500).json({ message: "Failed to mark notification as read" });
  }
});

// Mark all notifications as read
router.post("/read-all", authenticateToken, async (req: AuthRequest, res) => {
  try {
    await Notification.updateMany(
      { userId: req.userId, isRead: false },
      { isRead: true }
    );

    res.json({ message: "All notifications marked as read" });
  } catch (error) {
    res.status(500).json({ message: "Failed to mark all notifications as read" });
  }
});

// Get unread count
router.get("/unread-count", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const count = await Notification.countDocuments({
      userId: req.userId,
      isRead: false,
    });

    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: "Failed to get unread count" });
  }
});

export default router;
