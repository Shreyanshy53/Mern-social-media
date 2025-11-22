import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Settings, UserPlus, UserMinus, Grid, Bookmark, MessageCircle, Phone, Video } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { User, Post } from "@shared/schema";
import { Link } from "wouter";

export default function Profile() {
  const [, params] = useRoute("/profile/:userId");
  const { user: currentUser } = useAuth();
  const { toast } = useToast();
  const userId = params?.userId;

  const { data: user, isLoading: userLoading } = useQuery<User>({
    queryKey: ["/api/users", userId],
    enabled: !!userId,
  });

  const { data: posts, isLoading: postsLoading } = useQuery<Post[]>({
    queryKey: ["/api/posts/user", userId],
    enabled: !!userId,
  });

  const { data: savedPosts, isLoading: savedLoading } = useQuery<Post[]>({
    queryKey: ["/api/posts/saved"],
    enabled: userId === currentUser?._id,
  });

  const isOwnProfile = userId === currentUser?._id;
  const isFollowing = user?.followers.includes(currentUser?._id || "");

  const handleFollow = async () => {
    try {
      await apiRequest("POST", `/api/users/${userId}/follow`, {});
      queryClient.invalidateQueries({ queryKey: ["/api/users", userId] });
      toast({
        title: isFollowing ? "Unfollowed" : "Following",
        description: isFollowing ? `You unfollowed ${user?.username}` : `You're now following ${user?.username}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update follow status",
        variant: "destructive",
      });
    }
  };

  if (userLoading) {
    return (
      <AppLayout>
        <div className="max-w-5xl mx-auto py-8 px-4">
          <Skeleton className="h-64 w-full" />
        </div>
      </AppLayout>
    );
  }

  if (!user) {
    return (
      <AppLayout>
        <div className="max-w-5xl mx-auto py-8 px-4 text-center">
          <p className="text-muted-foreground">User not found</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto py-8 px-4">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          <Avatar className="h-32 w-32 md:h-40 md:w-40">
            <AvatarImage src={user.avatar} />
            <AvatarFallback className="text-4xl">{user?.username?.[0]?.toUpperCase() || "U"}</AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-heading font-semibold" data-testid="profile-username">
                {user.username}
              </h1>
              {isOwnProfile ? (
                <Link href="/settings">
                  <Button variant="secondary" data-testid="button-edit-profile">
                    <Settings className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </Link>
              ) : (
                <div className="flex gap-2">
                  <Link href={`/chat?userId=${user._id}`}>
                    <Button variant="default" data-testid="button-message">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Message
                    </Button>
                  </Link>
                  <Button variant="outline" size="icon" data-testid="button-audio-call-profile">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" data-testid="button-video-call-profile">
                    <Video className="h-4 w-4" />
                  </Button>
                  <Button
                    onClick={handleFollow}
                    variant={isFollowing ? "secondary" : "outline"}
                    data-testid="button-follow"
                  >
                    {isFollowing ? (
                      <>
                        <UserMinus className="h-4 w-4 mr-2" />
                        Unfollow
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-4 w-4 mr-2" />
                        Follow
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>

            <div className="flex gap-8">
              <div data-testid="profile-stats-posts">
                <span className="font-semibold">{posts?.length || 0}</span>{" "}
                <span className="text-muted-foreground">posts</span>
              </div>
              <div data-testid="profile-stats-followers">
                <span className="font-semibold">{user.followers.length}</span>{" "}
                <span className="text-muted-foreground">followers</span>
              </div>
              <div data-testid="profile-stats-following">
                <span className="font-semibold">{user.following.length}</span>{" "}
                <span className="text-muted-foreground">following</span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-semibold text-lg" data-testid="profile-fullname">{user.fullName}</p>
              <p className="text-sm text-muted-foreground">@{user.username}</p>
              {user.bio && <p className="text-sm mt-2" data-testid="profile-bio">{user.bio}</p>}
              
              <div className="flex gap-4 text-sm text-muted-foreground pt-2">
                {(user as any)?.dateOfBirth && (
                  <span data-testid="profile-dob">
                    📅 Born {new Date((user as any).dateOfBirth).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </span>
                )}
                {(user as any)?.city && (
                  <span data-testid="profile-city">
                    📍 {(user as any).city}
                  </span>
                )}
              </div>
              
              {user.website && (
                <a
                  href={user.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline block"
                  data-testid="profile-website"
                >
                  🔗 {user.website}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Posts Grid */}
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full justify-start border-t">
            <TabsTrigger value="posts" data-testid="tab-posts">
              <Grid className="h-4 w-4 mr-2" />
              Posts
            </TabsTrigger>
            {isOwnProfile && (
              <TabsTrigger value="saved" data-testid="tab-saved">
                <Bookmark className="h-4 w-4 mr-2" />
                Saved
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="posts" className="mt-6">
            <div className="grid grid-cols-3 gap-1 md:gap-4">
              {postsLoading ? (
                Array.from({ length: 9 }).map((_, i) => (
                  <Skeleton key={i} className="aspect-square w-full" />
                ))
              ) : posts && posts.length > 0 ? (
                posts.map((post) => (
                  <Link key={post._id} href={`/post/${post._id}`} className="relative aspect-square overflow-hidden hover-elevate" data-testid={`grid-post-${post._id}`}>
                    {post.mediaUrl && (
                      <img
                        src={post.mediaUrl}
                        alt="Post"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </Link>
                ))
              ) : (
                <div className="col-span-3 text-center py-12">
                  <p className="text-muted-foreground">No posts yet</p>
                </div>
              )}
            </div>
          </TabsContent>

          {isOwnProfile && (
            <TabsContent value="saved" className="mt-6">
              <div className="grid grid-cols-3 gap-1 md:gap-4">
                {savedLoading ? (
                  Array.from({ length: 9 }).map((_, i) => (
                    <Skeleton key={i} className="aspect-square w-full" />
                  ))
                ) : savedPosts && savedPosts.length > 0 ? (
                  savedPosts.map((post) => (
                    <Link key={post._id} href={`/post/${post._id}`} className="relative aspect-square overflow-hidden hover-elevate">
                      {post.mediaUrl && (
                        <img
                          src={post.mediaUrl}
                          alt="Post"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </Link>
                  ))
                ) : (
                  <div className="col-span-3 text-center py-12">
                    <p className="text-muted-foreground">No saved posts</p>
                  </div>
                )}
              </div>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </AppLayout>
  );
}
