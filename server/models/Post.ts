import mongoose, { Schema, Document } from "mongoose";
import type { Post as IPost } from "@shared/schema";

export interface PostDocument extends Omit<IPost, "_id">, Document {}

const postSchema = new Schema<PostDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    caption: {
      type: String,
      maxlength: 2200,
    },
    mediaUrl: {
      type: String,
    },
    mediaType: {
      type: String,
      enum: ["image", "video"],
    },
    likes: [{
      type: Schema.Types.ObjectId,
      ref: "User",
    }],
  },
  {
    timestamps: true,
  }
);

postSchema.index({ userId: 1, createdAt: -1 });
postSchema.index({ createdAt: -1 });

export const Post = mongoose.model<PostDocument>("Post", postSchema);

// Clean up bad indexes when model is initialized
setTimeout(async () => {
  try {
    const indexes = await Post.collection.getIndexes();
    for (const indexName in indexes) {
      const indexInfo = indexes[indexName];
      if (indexInfo.unique && indexName !== '_id_') {
        try {
          await Post.collection.dropIndex(indexName);
        } catch (e) {
          // Ignore if index doesn't exist
        }
      }
    }
  } catch (e) {
    // Continue even if cleanup fails
  }
}, 1000);
