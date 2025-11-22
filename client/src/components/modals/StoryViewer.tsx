import { useEffect, useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Story, User } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

interface StoryViewerProps {
  story: Story & { user?: User };
  onClose: () => void;
}

export function StoryViewer({ story, onClose }: StoryViewerProps) {
  const [progress, setProgress] = useState(0);
  const duration = story.mediaType === "video" ? 15000 : 5000; // 15s for video, 5s for image

  useEffect(() => {
    // Mark story as viewed
    apiRequest("POST", `/api/stories/${story._id}/view`, {}).catch(console.error);

    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + (100 / duration) * 100;
        if (newProgress >= 100) {
          clearInterval(interval);
          onClose();
          return 100;
        }
        return newProgress;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [story._id, duration, onClose]);

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-md h-[90vh] p-0 bg-black" data-testid="story-viewer">
        <div className="relative h-full flex flex-col">
          {/* Progress bar */}
          <div className="absolute top-0 left-0 right-0 z-10 p-2">
            <Progress value={progress} className="h-1" />
          </div>

          {/* Header */}
          <div className="absolute top-6 left-0 right-0 z-10 flex items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <Avatar className="h-10 w-10 border-2 border-white">
                <AvatarImage src={story.user?.avatar} />
                <AvatarFallback>{story.user?.username?.[0].toUpperCase()}</AvatarFallback>
              </Avatar>
              <span className="text-white font-semibold">{story.user?.username}</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-white hover:bg-white/20"
              data-testid="button-close-story"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Story content */}
          <div className="flex-1 flex items-center justify-center">
            {story.mediaType === "video" ? (
              <video
                src={story.mediaUrl}
                autoPlay
                className="max-h-full max-w-full"
                data-testid="story-video"
              />
            ) : (
              <img
                src={story.mediaUrl}
                alt="Story"
                className="max-h-full max-w-full object-contain"
                data-testid="story-image"
              />
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
