import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "@/components/layout/AppLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Heart, MessageCircle, UserPlus } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { Notification, User } from "@shared/schema";
import { Link } from "wouter";

export default function Notifications() {
  const { data: notifications, isLoading } = useQuery<
    (Notification & { fromUser?: User })[]
  >({
    queryKey: ["/api/notifications"],
  });

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "like":
        return <Heart className="h-5 w-5 text-red-500 fill-red-500" />;
      case "comment":
        return <MessageCircle className="h-5 w-5 text-primary" />;
      case "follow":
        return <UserPlus className="h-5 w-5 text-primary" />;
      default:
        return <Heart className="h-5 w-5" />;
    }
  };

  const getNotificationText = (notification: Notification & { fromUser?: User }) => {
    switch (notification.type) {
      case "like":
        return "liked your post";
      case "comment":
        return "commented on your post";
      case "follow":
        return "started following you";
      case "message":
        return "sent you a message";
      default:
        return "";
    }
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto py-6 px-4">
        <h1 className="text-2xl font-heading font-semibold mb-6">Notifications</h1>

        <ScrollArea className="h-[calc(100vh-12rem)]">
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <Skeleton className="h-4 flex-1" />
                </div>
              ))}
            </div>
          ) : notifications && notifications.length > 0 ? (
            <div className="space-y-1">
              {notifications.map((notification) => (
                <div
                  key={notification._id}
                  className={`p-4 flex items-center gap-3 hover-elevate rounded-lg ${
                    !notification.isRead ? "bg-accent/50" : ""
                  }`}
                  data-testid={`notification-${notification._id}`}
                >
                  <Link href={`/profile/${notification.fromUserId}`}>
                    <a>
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={notification.fromUser?.avatar} />
                        <AvatarFallback>
                          {notification.fromUser?.username?.[0].toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </a>
                  </Link>
                  <div className="flex-1">
                    <p className="text-sm">
                      <Link href={`/profile/${notification.fromUserId}`}>
                        <a className="font-semibold hover:underline">
                          {notification.fromUser?.username}
                        </a>
                      </Link>{" "}
                      {getNotificationText(notification)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(notification.createdAt), {
                        addSuffix: true,
                      })}
                    </p>
                  </div>
                  <div>{getNotificationIcon(notification.type)}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              No notifications yet
            </div>
          )}
        </ScrollArea>
      </div>
    </AppLayout>
  );
}
