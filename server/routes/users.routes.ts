import { Router } from "express";
import { User } from "../models/User";
import { Notification } from "../models/Notification";
import { authenticateToken, AuthRequest } from "../middleware/auth";
import { upload } from "../middleware/upload";
import { cloudinary } from "../config/cloudinary";
import { updateProfileSchema } from "@shared/schema";

const router = Router();

// Get user by ID
router.get("/:userId", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const user = await User.findById(req.params.userId).select("-password");
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Failed to get user" });
  }
});

// Update profile
router.patch("/profile", authenticateToken, upload.single("avatar"), async (req: AuthRequest, res) => {
  try {
    const validated = updateProfileSchema.parse(req.body);
    const updateData: any = { ...validated };

    // Upload avatar to Cloudinary if provided
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "avatars",
        transformation: [{ width: 400, height: 400, crop: "fill" }],
      });
      updateData.avatar = result.secure_url;
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      updateData,
      { new: true }
    ).select("-password");

    res.json(user);
  } catch (error: any) {
    res.status(400).json({ message: error.message || "Failed to update profile" });
  }
});

// Follow/Unfollow user
router.post("/:userId/follow", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const targetUserId = req.params.userId;
    const currentUserId = req.userId!;

    if (targetUserId === currentUserId) {
      return res.status(400).json({ message: "Cannot follow yourself" });
    }

    const targetUser = await User.findById(targetUserId);
    const currentUser = await User.findById(currentUserId);

    if (!targetUser || !currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const isFollowing = currentUser.following.includes(targetUserId as any);

    if (isFollowing) {
      // Unfollow
      currentUser.following = currentUser.following.filter(
        (id) => id.toString() !== targetUserId
      );
      targetUser.followers = targetUser.followers.filter(
        (id) => id.toString() !== currentUserId
      );
    } else {
      // Follow
      currentUser.following.push(targetUserId as any);
      targetUser.followers.push(currentUserId as any);

      // Create notification
      await Notification.create({
        userId: targetUserId,
        type: "follow",
        fromUserId: currentUserId,
      });
    }

    await currentUser.save();
    await targetUser.save();

    res.json({ message: isFollowing ? "Unfollowed" : "Followed" });
  } catch (error) {
    res.status(500).json({ message: "Failed to update follow status" });
  }
});

// Search users
router.get("/search/:query", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const query = req.params.query;
    const users = await User.find({
      $or: [
        { username: { $regex: query, $options: "i" } },
        { fullName: { $regex: query, $options: "i" } },
      ],
    })
      .select("-password")
      .limit(20);

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Search failed" });
  }
});

// Get suggested users
router.get("/suggestions/all", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const currentUser = await User.findById(req.userId);
    
    if (!currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Get users not followed by current user
    const suggestions = await User.find({
      _id: { $nin: [...currentUser.following, currentUser._id] },
    })
      .select("-password")
      .limit(10);

    res.json(suggestions);
  } catch (error) {
    res.status(500).json({ message: "Failed to get suggestions" });
  }
});

export default router;
