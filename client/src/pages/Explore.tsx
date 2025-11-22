import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "@/components/layout/AppLayout";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Search } from "lucide-react";
import { Link } from "wouter";
import type { Post } from "@shared/schema";

export default function Explore() {
  const { data: posts, isLoading } = useQuery<Post[]>({
    queryKey: ["/api/posts/explore"],
  });

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto py-6 px-4">
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search"
              className="pl-10"
              data-testid="input-search"
            />
          </div>
        </div>

        <h2 className="text-xl font-heading font-semibold mb-4">Explore</h2>

        <div className="grid grid-cols-3 gap-1 md:gap-4">
          {isLoading ? (
            Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square w-full" />
            ))
          ) : posts && posts.length > 0 ? (
            posts.map((post) => (
              <Link key={post._id} href={`/post/${post._id}`}>
                <a
                  className="relative aspect-square overflow-hidden hover-elevate"
                  data-testid={`explore-post-${post._id}`}
                >
                  {post.mediaUrl && (
                    <img
                      src={post.mediaUrl}
                      alt="Post"
                      className="w-full h-full object-cover"
                    />
                  )}
                </a>
              </Link>
            ))
          ) : (
            <div className="col-span-3 text-center py-12">
              <p className="text-muted-foreground">No posts to explore</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
