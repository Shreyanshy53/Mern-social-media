import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { Post, User } from "@shared/schema";
import { Link } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface PostCardProps {
  post: Post & { user?: User };
}

export function PostCard({ post }: PostCardProps) {
  const { user: currentUser } = useAuth();
  const { toast } = useToast();
  const [isLiked, setIsLiked] = useState(post.likes.includes(currentUser?._id || ""));
  const [likesCount, setLikesCount] = useState(post.likes.length);

  const handleLike = async () => {
    try {
      await apiRequest("POST", `/api/posts/${post._id}/like`, {});
      setIsLiked(!isLiked);
      setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to like post",
        variant: "destructive",
      });
    }
  };

  const handleSave = async () => {
    try {
      await apiRequest("POST", `/api/posts/${post._id}/save`, {});
      toast({
        title: "Saved",
        description: "Post saved to your collection",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save post",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="mb-4" data-testid={`post-${post._id}`}>
      <CardHeader className="flex flex-row items-center gap-3 p-4">
        <Link href={`/profile/${post.userId}`}>
          <Avatar className="h-10 w-10">
            <AvatarImage src={post.user?.avatar} />
            <AvatarFallback>{post.user?.username?.[0]?.toUpperCase() || "U"}</AvatarFallback>
          </Avatar>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <Link href={`/profile/${post.userId}`} className="font-heading font-semibold hover:underline" data-testid="post-username">
              {post.user?.fullName || post.user?.username}
            </Link>
            <span className="text-xs text-muted-foreground">@{post.user?.username}</span>
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground" data-testid="post-timestamp">
              {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
            </span>
          </div>
        </div>
        <Button variant="ghost" size="icon" data-testid="button-post-menu">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </CardHeader>

      {post.mediaUrl && (
        <div className="relative w-full aspect-square bg-muted">
          {post.mediaType === "video" ? (
            <video
              src={post.mediaUrl}
              controls
              className="w-full h-full object-cover"
              data-testid="post-video"
            />
          ) : (
            <img
              src={post.mediaUrl}
              alt="Post"
              className="w-full h-full object-cover"
              data-testid="post-image"
            />
          )}
        </div>
      )}

      <CardContent className="p-4 space-y-3">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleLike}
            data-testid="button-like"
          >
            <Heart className={`h-6 w-6 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
          <Button variant="ghost" size="icon" data-testid="button-comment">
            <MessageCircle className="h-6 w-6" />
          </Button>
          <Button variant="ghost" size="icon" data-testid="button-share">
            <Send className="h-6 w-6" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="ml-auto"
            onClick={handleSave}
            data-testid="button-save"
          >
            <Bookmark className="h-6 w-6" />
          </Button>
        </div>

        {likesCount > 0 && (
          <p className="font-semibold text-sm" data-testid="post-likes">
            {likesCount} {likesCount === 1 ? "like" : "likes"}
          </p>
        )}

        {post.caption && (
          <p className="text-sm" data-testid="post-caption">
            <Link href={`/profile/${post.userId}`} className="font-semibold hover:underline mr-2">
              {post.user?.username}
            </Link>
            {post.caption}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
