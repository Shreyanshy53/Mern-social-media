import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Story, User } from "@shared/schema";
import { useAuth } from "@/contexts/AuthContext";

interface StoryCircleProps {
  story: Story & { user?: User };
  onClick: () => void;
}

export function StoryCircle({ story, onClick }: StoryCircleProps) {
  const { user: currentUser } = useAuth();
  const isViewed = story.viewedBy.includes(currentUser?._id || "");

  return (
    <div
      className="flex flex-col items-center gap-1 cursor-pointer hover-elevate rounded-lg p-2"
      onClick={onClick}
      data-testid={`story-${story._id}`}
    >
      <div
        className={`p-[2px] rounded-full ${
          isViewed
            ? "bg-muted"
            : "bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500"
        }`}
      >
        <div className="p-[2px] bg-background rounded-full">
          <Avatar className="h-16 w-16">
            <AvatarImage src={story.user?.avatar} />
            <AvatarFallback>{story.user?.username?.[0].toUpperCase()}</AvatarFallback>
          </Avatar>
        </div>
      </div>
      <span className="text-xs text-muted-foreground truncate max-w-[80px]">
        {story.user?.username}
      </span>
    </div>
  );
}
