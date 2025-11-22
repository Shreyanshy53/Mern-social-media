import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "@/components/layout/AppLayout";
import { PostCard } from "@/components/posts/PostCard";
import { StoryCircle } from "@/components/stories/StoryCircle";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useState } from "react";
import { StoryViewer } from "@/components/modals/StoryViewer";
import type { Post, Story, User } from "@shared/schema";

export default function Home() {
  const [selectedStory, setSelectedStory] = useState<(Story & { user?: User }) | null>(null);

  const { data: stories, isLoading: storiesLoading } = useQuery<(Story & { userId?: User })[]>({
    queryKey: ["/api/stories"],
  });

  const { data: posts, isLoading: postsLoading } = useQuery<(Post & { userId?: User })[]>({
    queryKey: ["/api/posts/feed"],
  });

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto py-6 px-4 md:px-0">
        {/* Stories Section */}
        <div className="mb-6">
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex gap-2 pb-4">
              {storiesLoading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <Skeleton className="h-3 w-12" />
                  </div>
                ))
              ) : (
                stories?.map((story) => (
                  <StoryCircle
                    key={story._id}
                    story={story}
                    onClick={() => setSelectedStory(story)}
                  />
                ))
              )}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>

        {/* Posts Feed */}
        <div>
          {postsLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="mb-4">
                <Skeleton className="h-96 w-full rounded-lg" />
              </div>
            ))
          ) : posts && posts.length > 0 ? (
            posts.map((post) => <PostCard key={post._id} post={post} />)
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No posts yet. Follow some users to see their posts!
              </p>
            </div>
          )}
        </div>
      </div>

      {selectedStory && (
        <StoryViewer
          story={selectedStory}
          onClose={() => setSelectedStory(null)}
        />
      )}
    </AppLayout>
  );
}
