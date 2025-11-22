import { Router } from "express";
import { Post } from "../models/Post";
import { Comment } from "../models/Comment";
import { SavedPost } from "../models/SavedPost";
import { Notification } from "../models/Notification";
import { User } from "../models/User";
import { authenticateToken, AuthRequest } from "../middleware/auth";
import { upload } from "../middleware/upload";
import { cloudinary } from "../config/cloudinary";
import { createPostSchema, updatePostSchema } from "@shared/schema";

const router = Router();

// Get feed posts (from followed users)
router.get("/feed", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const currentUser = await User.findById(req.userId);
    
    if (!currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const posts = await Post.find({
      userId: { $in: [...currentUser.following, currentUser._id] },
    })
      .sort({ createdAt: -1 })
      .limit(50)
      .populate("userId", "username fullName avatar");

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Failed to get feed" });
  }
});

// Get explore posts
router.get("/explore", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const posts = await Post.find({ mediaUrl: { $exists: true, $ne: "" } })
      .sort({ likes: -1, createdAt: -1 })
      .limit(50)
      .populate("userId", "username fullName avatar");

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Failed to get explore posts" });
  }
});

// Get user posts
router.get("/user/:userId", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const posts = await Post.find({ userId: req.params.userId })
      .sort({ createdAt: -1 })
      .populate("userId", "username fullName avatar");

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Failed to get user posts" });
  }
});

// Get saved posts
router.get("/saved", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const savedPosts = await SavedPost.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .populate({
        path: "postId",
        populate: { path: "userId", select: "username fullName avatar" },
      });

    const posts = savedPosts.map((sp) => sp.postId);
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Failed to get saved posts" });
  }
});

// Create post
router.post("/", authenticateToken, upload.single("media"), async (req: AuthRequest, res) => {
  try {
    const { caption } = req.body;
    let mediaUrl = "";
    let mediaType: "image" | "video" | undefined;

    if (req.file) {
      const isVideo = req.file.mimetype.startsWith("video");
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "posts",
        resource_type: isVideo ? "video" : "image",
      });
      mediaUrl = result.secure_url;
      mediaType = isVideo ? "video" : "image";
    }

    const post = await Post.create({
      userId: req.userId,
      caption,
      mediaUrl,
      mediaType,
    });

    const populatedPost = await Post.findById(post._id).populate(
      "userId",
      "username fullName avatar"
    );

    res.json(populatedPost);
  } catch (error: any) {
    res.status(400).json({ message: error.message || "Failed to create post" });
  }
});

// Update post
router.patch("/:postId", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const validated = updatePostSchema.parse(req.body);
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.userId.toString() !== req.userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.postId,
      validated,
      { new: true }
    ).populate("userId", "username fullName avatar");

    res.json(updatedPost);
  } catch (error: any) {
    res.status(400).json({ message: error.message || "Failed to update post" });
  }
});

// Delete post
router.delete("/:postId", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.userId.toString() !== req.userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Post.findByIdAndDelete(req.params.postId);
    await Comment.deleteMany({ postId: req.params.postId });
    await SavedPost.deleteMany({ postId: req.params.postId });

    res.json({ message: "Post deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete post" });
  }
});

// Like/Unlike post
router.post("/:postId/like", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const userIdStr = req.userId!;
    const isLiked = post.likes.some((id) => id.toString() === userIdStr);

    if (isLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== userIdStr);
    } else {
      post.likes.push(userIdStr as any);

      // Create notification if not own post
      if (post.userId.toString() !== userIdStr) {
        await Notification.create({
          userId: post.userId,
          type: "like",
          fromUserId: userIdStr,
          postId: post._id,
        });
      }
    }

    await post.save();
    res.json({ message: isLiked ? "Unliked" : "Liked" });
  } catch (error) {
    res.status(500).json({ message: "Failed to like post" });
  }
});

// Save/Unsave post
router.post("/:postId/save", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const existingSave = await SavedPost.findOne({
      userId: req.userId,
      postId: req.params.postId,
    });

    if (existingSave) {
      await SavedPost.findByIdAndDelete(existingSave._id);
      res.json({ message: "Unsaved" });
    } else {
      await SavedPost.create({
        userId: req.userId,
        postId: req.params.postId,
      });
      res.json({ message: "Saved" });
    }
  } catch (error) {
    res.status(500).json({ message: "Failed to save post" });
  }
});

// Get post comments
router.get("/:postId/comments", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId })
      .sort({ createdAt: -1 })
      .populate("userId", "username fullName avatar");

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: "Failed to get comments" });
  }
});

// Add comment
router.post("/:postId/comments", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { text } = req.body;
    
    const comment = await Comment.create({
      postId: req.params.postId,
      userId: req.userId,
      text,
    });

    const populatedComment = await Comment.findById(comment._id).populate(
      "userId",
      "username fullName avatar"
    );

    // Create notification
    const post = await Post.findById(req.params.postId);
    if (post && post.userId.toString() !== req.userId) {
      await Notification.create({
        userId: post.userId,
        type: "comment",
        fromUserId: req.userId,
        postId: req.params.postId,
        commentId: comment._id,
      });
    }

    res.json(populatedComment);
  } catch (error) {
    res.status(500).json({ message: "Failed to add comment" });
  }
});

export default router;
