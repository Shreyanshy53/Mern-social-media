import { Router } from "express";
import { Story } from "../models/Story";
import { User } from "../models/User";
import { authenticateToken, AuthRequest } from "../middleware/auth";
import { upload } from "../middleware/upload";
import { cloudinary } from "../config/cloudinary";

const router = Router();

// Get stories from followed users
router.get("/", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const currentUser = await User.findById(req.userId);
    
    if (!currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const now = new Date();
    const stories = await Story.find({
      userId: { $in: [...currentUser.following, currentUser._id] },
      expiresAt: { $gt: now },
    })
      .sort({ createdAt: -1 })
      .populate("userId", "username fullName avatar");

    res.json(stories);
  } catch (error) {
    res.status(500).json({ message: "Failed to get stories" });
  }
});

// Create story
router.post("/", authenticateToken, upload.single("media"), async (req: AuthRequest, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Media file is required" });
    }

    const isVideo = req.file.mimetype.startsWith("video");
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "stories",
      resource_type: isVideo ? "video" : "image",
    });

    // Stories expire after 24 hours
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24);

    const story = await Story.create({
      userId: req.userId,
      mediaUrl: result.secure_url,
      mediaType: isVideo ? "video" : "image",
      expiresAt,
    });

    const populatedStory = await Story.findById(story._id).populate(
      "userId",
      "username fullName avatar"
    );

    res.json(populatedStory);
  } catch (error) {
    res.status(500).json({ message: "Failed to create story" });
  }
});

// Mark story as viewed
router.post("/:storyId/view", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const story = await Story.findById(req.params.storyId);

    if (!story) {
      return res.status(404).json({ message: "Story not found" });
    }

    if (!story.viewedBy.includes(req.userId! as any)) {
      story.viewedBy.push(req.userId! as any);
      await story.save();
    }

    res.json({ message: "Story viewed" });
  } catch (error) {
    res.status(500).json({ message: "Failed to mark story as viewed" });
  }
});

export default router;
