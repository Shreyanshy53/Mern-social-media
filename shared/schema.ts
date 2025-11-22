import { z } from "zod";

// ============= USER SCHEMAS =============
export interface User {
  _id: string;
  username: string;
  email: string;
  password: string;
  fullName: string;
  bio?: string;
  avatar?: string;
  website?: string;
  dateOfBirth?: Date;
  city?: string;
  isPrivate: boolean;
  followers: string[];
  following: string[];
  createdAt: Date;
  updatedAt: Date;
}

export const registerSchema = z.object({
  username: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_]+$/),
  email: z.string().email(),
  password: z.string().min(6),
  fullName: z.string().min(1).max(100),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const updateProfileSchema = z.object({
  fullName: z.string().min(1).max(100).optional(),
  bio: z.string().max(500).optional(),
  website: z.string().url().optional().or(z.literal("")),
  dateOfBirth: z.string().optional(),
  city: z.string().max(100).optional(),
  isPrivate: z.boolean().optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

// ============= POST SCHEMAS =============
export interface Post {
  _id: string;
  userId: string;
  caption?: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
  likes: string[];
  createdAt: Date;
  updatedAt: Date;
}

export const createPostSchema = z.object({
  caption: z.string().max(2200).optional(),
  mediaUrl: z.string().optional(),
  mediaType: z.enum(["image", "video"]).optional(),
});

export const updatePostSchema = z.object({
  caption: z.string().max(2200).optional(),
});

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;

// ============= COMMENT SCHEMAS =============
export interface Comment {
  _id: string;
  postId: string;
  userId: string;
  text: string;
  createdAt: Date;
  updatedAt: Date;
}

export const createCommentSchema = z.object({
  postId: z.string(),
  text: z.string().min(1).max(500),
});

export type CreateCommentInput = z.infer<typeof createCommentSchema>;

// ============= STORY SCHEMAS =============
export interface Story {
  _id: string;
  userId: string;
  mediaUrl: string;
  mediaType: "image" | "video";
  viewedBy: string[];
  expiresAt: Date;
  createdAt: Date;
}

export const createStorySchema = z.object({
  mediaUrl: z.string(),
  mediaType: z.enum(["image", "video"]),
});

export type CreateStoryInput = z.infer<typeof createStorySchema>;

// ============= MESSAGE SCHEMAS =============
export interface Message {
  _id: string;
  conversationId: string;
  senderId: string;
  text: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
  seenBy: string[];
  createdAt: Date;
}

export const sendMessageSchema = z.object({
  conversationId: z.string(),
  text: z.string().min(1).max(2000).optional(),
  mediaUrl: z.string().optional(),
  mediaType: z.enum(["image", "video"]).optional(),
});

export type SendMessageInput = z.infer<typeof sendMessageSchema>;

// ============= CONVERSATION SCHEMAS =============
export interface Conversation {
  _id: string;
  participants: string[];
  lastMessage?: string;
  lastMessageAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// ============= NOTIFICATION SCHEMAS =============
export interface Notification {
  _id: string;
  userId: string;
  type: "like" | "comment" | "follow" | "message";
  fromUserId: string;
  postId?: string;
  commentId?: string;
  isRead: boolean;
  createdAt: Date;
}

// ============= SAVED POST SCHEMAS =============
export interface SavedPost {
  _id: string;
  userId: string;
  postId: string;
  createdAt: Date;
}
