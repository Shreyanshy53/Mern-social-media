import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "@/components/layout/AppLayout";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { Search as SearchIcon } from "lucide-react";

interface UserResult {
  _id: string;
  username: string;
  fullName: string;
  avatar?: string;
  bio?: string;
}

export default function Search() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: results, isLoading } = useQuery({
    queryKey: ["/api/users/search", searchQuery],
    enabled: searchQuery.length > 0,
  });

  const searchResults = (results || []) as UserResult[];

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto py-8 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold mb-6">Find Users</h1>
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search by username or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-users"
              autoFocus
            />
          </div>
        </div>

        {searchQuery ? (
          isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 p-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-48" />
                  </div>
                </div>
              ))}
            </div>
          ) : searchResults.length > 0 ? (
            <div className="space-y-4">
              {searchResults.map((user) => (
                <Link key={user._id} href={`/profile/${user._id}`}>
                  <Card className="hover-elevate cursor-pointer" data-testid={`search-user-${user._id}`}>
                    <CardHeader className="flex flex-row items-center gap-4 p-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.username?.[0]?.toUpperCase() || "U"}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-heading font-semibold truncate" data-testid={`user-fullname-${user._id}`}>
                          {user.fullName || user.username}
                        </h3>
                        <p className="text-sm text-muted-foreground truncate" data-testid={`user-username-${user._id}`}>
                          @{user.username}
                        </p>
                      </div>
                    </CardHeader>
                    {user.bio && (
                      <CardContent className="pt-0">
                        <p className="text-sm line-clamp-2">{user.bio}</p>
                      </CardContent>
                    )}
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No users found. Try a different search.</p>
            </div>
          )
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <SearchIcon className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <p>Enter a username or name to find users</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
