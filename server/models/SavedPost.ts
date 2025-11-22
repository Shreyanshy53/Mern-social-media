import mongoose, { Schema, Document } from "mongoose";
import type { SavedPost as ISavedPost } from "@shared/schema";

export interface SavedPostDocument extends Omit<ISavedPost, "_id">, Document {}

const savedPostSchema = new Schema<SavedPostDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    postId: {
      type: Schema.Types.ObjectId,
      ref: "Post",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

savedPostSchema.index({ userId: 1, postId: 1 }, { unique: true });

export const SavedPost = mongoose.model<SavedPostDocument>("SavedPost", savedPostSchema);
