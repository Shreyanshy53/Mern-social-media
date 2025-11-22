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

// Clean up indexes on model creation
Post.on('index', async () => {
  try {
    // Drop all indexes except _id
    const indexes = await Post.collection.getIndexes();
    for (const indexName of Object.keys(indexes)) {
      if (indexName !== '_id_') {
        try {
          await Post.collection.dropIndex(indexName);
        } catch (e) {
          // Ignore errors
        }
      }
    }
    // Recreate only the indexes we want
    await Post.collection.createIndex({ userId: 1, createdAt: -1 });
    await Post.collection.createIndex({ createdAt: -1 });
  } catch (e) {
    console.error('Index cleanup error:', e);
  }
});
