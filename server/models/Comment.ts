import mongoose, { Schema, Document } from "mongoose";
import type { Comment as IComment } from "@shared/schema";

export interface CommentDocument extends Omit<IComment, "_id">, Document {}

const commentSchema = new Schema<CommentDocument>(
  {
    postId: {
      type: Schema.Types.ObjectId,
      ref: "Post",
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      required: true,
      maxlength: 500,
    },
  },
  {
    timestamps: true,
  }
);

commentSchema.index({ postId: 1, createdAt: -1 });

export const Comment = mongoose.model<CommentDocument>("Comment", commentSchema);
