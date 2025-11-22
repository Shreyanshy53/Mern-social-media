import mongoose, { Schema, Document } from "mongoose";
import type { Conversation as IConversation } from "@shared/schema";

export interface ConversationDocument extends Omit<IConversation, "_id">, Document {}

const conversationSchema = new Schema<ConversationDocument>(
  {
    participants: [{
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    }],
    lastMessage: {
      type: String,
    },
    lastMessageAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

conversationSchema.index({ participants: 1 });
conversationSchema.index({ lastMessageAt: -1 });

export const Conversation = mongoose.model<ConversationDocument>("Conversation", conversationSchema);
