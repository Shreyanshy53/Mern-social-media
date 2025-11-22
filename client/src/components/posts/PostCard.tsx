import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Share2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { Post, User, Comment } from "@shared/schema";
import { Link } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface PostCardProps {
  post: Post & { userId?: User };
}

export function PostCard({ post }: PostCardProps) {
  const { user: currentUser } = useAuth();
  const { toast } = useToast();
  const [isLiked, setIsLiked] = useState(post.likes.includes(currentUser?._id || ""));
  const [likesCount, setLikesCount] = useState(post.likes.length);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: comments = [] } = useQuery<(Comment & { userId?: User })[]>({
    queryKey: ["/api/posts", post._id, "comments"],
    enabled: showComments,
  });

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

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setIsSubmitting(true);
    try {
      await apiRequest("POST", `/api/posts/${post._id}/comments`, {
        text: commentText,
      });
      setCommentText("");
      queryClient.invalidateQueries({ queryKey: ["/api/posts", post._id, "comments"] });
      toast({
        title: "Comment added",
        description: "Your comment has been posted",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to post comment",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleShare = async () => {
    try {
      const shareUrl = `${window.location.origin}?postId=${post._id}`;
      if (navigator.share) {
        await navigator.share({
          title: `Check out this post from ${(post.userId as any)?.username}`,
          url: shareUrl,
        });
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(shareUrl);
        toast({
          title: "Copied",
          description: "Post link copied to clipboard",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to share post",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="mb-4" data-testid={`post-${post._id}`}>
      <CardHeader className="flex flex-row items-center gap-3 p-4">
        <Link href={`/profile/${typeof post.userId === "string" ? post.userId : (post.userId as any)?._id}`}>
          <Avatar className="h-10 w-10">
            <AvatarImage src={(post.userId as any)?.avatar} />
            <AvatarFallback>{(post.userId as any)?.username?.[0]?.toUpperCase() || "U"}</AvatarFallback>
          </Avatar>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <Link href={`/profile/${typeof post.userId === "string" ? post.userId : (post.userId as any)?._id}`} className="font-heading font-semibold hover:underline" data-testid="post-username">
              {(post.userId as any)?.fullName || (post.userId as any)?.username || "Unknown User"}
            </Link>
            <span className="text-xs text-muted-foreground">@{(post.userId as any)?.username}</span>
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
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setShowComments(!showComments)}
            data-testid="button-comment"
          >
            <MessageCircle className="h-6 w-6" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleShare}
            data-testid="button-share"
          >
            <Share2 className="h-6 w-6" />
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
            <Link href={`/profile/${typeof post.userId === "string" ? post.userId : (post.userId as any)?._id}`} className="font-semibold hover:underline mr-2">
              {(post.userId as any)?.username || "Unknown"}
            </Link>
            {post.caption}
          </p>
        )}

        {showComments && (
          <div className="border-t pt-4 space-y-3" data-testid="comments-section">
            <div className="max-h-64 overflow-y-auto space-y-2">
              {comments && comments.length > 0 ? (
                comments.map((comment: any) => (
                  <div key={comment._id} className="flex gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={typeof comment.userId === "string" ? undefined : (comment.userId as any)?.avatar} />
                      <AvatarFallback>{typeof comment.userId === "string" ? "U" : (comment.userId as any)?.username?.[0]?.toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="bg-muted rounded-lg px-3 py-2">
                        <p className="font-semibold text-sm">{typeof comment.userId === "string" ? "User" : (comment.userId as any)?.fullName || (comment.userId as any)?.username}</p>
                        <p className="text-sm">{comment.text}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No comments yet. Be the first to comment!</p>
              )}
            </div>

            <form onSubmit={handleCommentSubmit} className="flex gap-2">
              <Input
                placeholder="Add a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                disabled={isSubmitting}
                data-testid="input-comment"
              />
              <Button 
                type="submit" 
                size="sm"
                disabled={isSubmitting || !commentText.trim()}
                data-testid="button-submit-comment"
              >
                Post
              </Button>
            </form>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
