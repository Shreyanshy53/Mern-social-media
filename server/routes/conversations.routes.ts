import { Router } from "express";
import { Conversation } from "../models/Conversation";
import { Message } from "../models/Message";
import { User } from "../models/User";
import { authenticateToken, AuthRequest } from "../middleware/auth";

const router = Router();

// Get all conversations
router.get("/", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.userId,
    })
      .sort({ lastMessageAt: -1 })
      .populate("participants", "username fullName avatar");

    // Add otherUser field
    const conversationsWithOtherUser = conversations.map((conv) => {
      const otherUser = conv.participants.find(
        (p: any) => p._id.toString() !== req.userId
      );
      return {
        ...conv.toObject(),
        otherUser,
      };
    });

    res.json(conversationsWithOtherUser);
  } catch (error) {
    res.status(500).json({ message: "Failed to get conversations" });
  }
});

// Get or create conversation
router.post("/", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { otherUserId } = req.body;

    let conversation = await Conversation.findOne({
      participants: { $all: [req.userId, otherUserId] },
    }).populate("participants", "username fullName avatar");

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [req.userId, otherUserId],
      });
      await conversation.populate("participants", "username fullName avatar");
    }

    const otherUser = (conversation.participants as any[]).find(
      (p: any) => p._id.toString() !== req.userId
    );

    res.json({
      ...conversation.toObject(),
      otherUser,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to create conversation" });
  }
});

// Get messages in a conversation
router.get("/:conversationId/messages", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const conversation = await Conversation.findById(req.params.conversationId);

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    if (!conversation.participants.includes(req.userId! as any)) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const messages = await Message.find({
      conversationId: req.params.conversationId,
    })
      .sort({ createdAt: 1 })
      .populate("senderId", "username fullName avatar");

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: "Failed to get messages" });
  }
});

// Send message
router.post("/:conversationId/messages", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { text } = req.body;
    const conversation = await Conversation.findById(req.params.conversationId);

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    if (!conversation.participants.includes(req.userId! as any)) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const message = await Message.create({
      conversationId: req.params.conversationId,
      senderId: req.userId,
      text,
    });

    const populatedMessage = await Message.findById(message._id).populate(
      "senderId",
      "username fullName avatar"
    );

    // Update conversation
    conversation.lastMessage = text;
    conversation.lastMessageAt = new Date();
    await conversation.save();

    res.json(populatedMessage);
  } catch (error) {
    res.status(500).json({ message: "Failed to send message" });
  }
});

// Mark messages as seen
router.post("/:conversationId/seen", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const conversation = await Conversation.findById(req.params.conversationId);

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    if (!conversation.participants.includes(req.userId! as any)) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Message.updateMany(
      {
        conversationId: req.params.conversationId,
        senderId: { $ne: req.userId },
        seenBy: { $ne: req.userId },
      },
      { $addToSet: { seenBy: req.userId } }
    );

    res.json({ message: "Messages marked as seen" });
  } catch (error) {
    res.status(500).json({ message: "Failed to mark messages as seen" });
  }
});

export default router;
