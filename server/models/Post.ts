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

// Clean up any invalid indexes on startup
postSchema.pre('save', async function(next) {
  try {
    const collection = this.collection;
    const indexes = await collection.getIndexes();
    
    // Drop any unique index on mediaUrl that shouldn't exist
    for (const indexName in indexes) {
      const indexInfo = indexes[indexName];
      if (indexInfo.unique && indexName !== '_id_') {
        try {
          await collection.dropIndex(indexName);
        } catch (e) {
          // Index might not exist, continue
        }
      }
    }
  } catch (e) {
    // Continue even if cleanup fails
  }
  next();
});

export const Post = mongoose.model<PostDocument>("Post", postSchema);
