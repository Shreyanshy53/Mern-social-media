import mongoose, { Schema, Document } from "mongoose";
import type { Story as IStory } from "@shared/schema";

export interface StoryDocument extends Omit<IStory, "_id">, Document {}

const storySchema = new Schema<StoryDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    mediaUrl: {
      type: String,
      required: true,
    },
    mediaType: {
      type: String,
      enum: ["image", "video"],
      required: true,
    },
    viewedBy: [{
      type: Schema.Types.ObjectId,
      ref: "User",
    }],
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 },
    },
  },
  {
    timestamps: true,
  }
);

storySchema.index({ userId: 1, createdAt: -1 });
storySchema.index({ expiresAt: 1 });

export const Story = mongoose.model<StoryDocument>("Story", storySchema);
