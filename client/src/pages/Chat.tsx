import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Send, Phone, Video, Paperclip, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useSocket } from "@/contexts/SocketContext";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";
import type { Conversation, Message, User } from "@shared/schema";

export default function Chat() {
  const { user: currentUser } = useAuth();
  const { socket, onlineUsers } = useSocket();
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messageText, setMessageText] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isCallActive, setIsCallActive] = useState(false);
  const [callType, setCallType] = useState<"audio" | "video" | null>(null);

  // Check if userId param is present to auto-create conversation
  const urlParams = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
  const userIdParam = urlParams.get("userId");

  // Auto-create conversation if userId is in URL params
  const [autoConvCreated, setAutoConvCreated] = useState(false);
  
  const { data: conversations, isLoading: conversationsLoading } = useQuery<
    (Conversation & { otherUser?: User })[]
  >({
    queryKey: ["/api/conversations"],
  });

  // Auto-create conversation from URL param
  const handleAutoCreateConversation = async () => {
    if (userIdParam && !autoConvCreated && conversations) {
      try {
        const response = await apiRequest("POST", "/api/conversations", {
          otherUserId: userIdParam,
        });
        setSelectedConversation(response._id);
        setAutoConvCreated(true);
        // Remove the userId param from URL
        window.history.replaceState({}, document.title, window.location.pathname);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to start conversation",
          variant: "destructive",
        });
      }
    }
  };

  const { data: messages, isLoading: messagesLoading } = useQuery<
    (Message & { sender?: User })[]
  >({
    queryKey: ["/api/conversations", selectedConversation, "messages"],
    enabled: !!selectedConversation,
  });

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedConversation) return;
    if (!messageText.trim() && !selectedFile) return;

    try {
      if (selectedFile) {
        // Handle file upload
        const formData = new FormData();
        formData.append("file", selectedFile);
        
        // Upload to a temporary location or directly to message
        const reader = new FileReader();
        reader.onload = (event) => {
          socket?.send(
            JSON.stringify({
              type: "message",
              conversationId: selectedConversation,
              text: messageText,
              attachment: {
                name: selectedFile.name,
                type: selectedFile.type,
                size: selectedFile.size,
              },
            })
          );
          setMessageText("");
          setSelectedFile(null);
        };
        reader.readAsDataURL(selectedFile);
      } else {
        socket?.send(
          JSON.stringify({
            type: "message",
            conversationId: selectedConversation,
            text: messageText,
          })
        );
        setMessageText("");
      }
      
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message",
        variant: "destructive",
      });
    }
  };

  const handleStartCall = (type: "audio" | "video") => {
    setCallType(type);
    setIsCallActive(true);
    toast({
      title: "Call Starting",
      description: `${type === "audio" ? "Audio" : "Video"} call initiated to ${selectedConv?.otherUser?.username}`,
    });
  };

  const selectedConv = conversations?.find((c) => c._id === selectedConversation);
  const isOnline = selectedConv?.otherUser
    ? onlineUsers.has(selectedConv.otherUser._id)
    : false;

  // Initialize conversation when component mounts
  React.useEffect(() => {
    handleAutoCreateConversation();
  }, [userIdParam, conversations]);

  return (
    <AppLayout>
      {isCallActive && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 rounded-lg">
          <div className="bg-background rounded-lg p-8 text-center max-w-md">
            <div className="mb-6">
              {callType === "audio" ? (
                <Phone className="h-12 w-12 mx-auto mb-4" />
              ) : (
                <Video className="h-12 w-12 mx-auto mb-4" />
              )}
            </div>
            <p className="text-lg font-semibold mb-2">
              {callType === "audio" ? "Audio" : "Video"} Call
            </p>
            <p className="text-muted-foreground mb-6">
              Calling {selectedConv?.otherUser?.username}...
            </p>
            <div className="flex gap-2 justify-center">
              <Button
                variant="destructive"
                onClick={() => {
                  setIsCallActive(false);
                  setCallType(null);
                }}
              >
                End Call
              </Button>
            </div>
          </div>
        </div>
      )}
      <div className="h-[calc(100vh-4rem)] md:h-screen flex">
        {/* Conversations List */}
        <div className="w-full md:w-80 border-r border-border">
          <div className="p-4 border-b border-border">
            <h2 className="text-xl font-heading font-semibold">Messages</h2>
          </div>
          <ScrollArea className="h-[calc(100%-5rem)]">
            {conversationsLoading ? (
              <div className="p-2 space-y-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : conversations && conversations.length > 0 ? (
              conversations.map((conv) => (
                <div
                  key={conv._id}
                  onClick={() => setSelectedConversation(conv._id)}
                  className={`p-4 cursor-pointer hover-elevate border-b border-border ${
                    selectedConversation === conv._id ? "bg-accent" : ""
                  }`}
                  data-testid={`conversation-${conv._id}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar>
                        <AvatarImage src={conv.otherUser?.avatar} />
                        <AvatarFallback>
                          {conv.otherUser?.username?.[0].toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      {onlineUsers.has(conv.otherUser?._id || "") && (
                        <div className="absolute bottom-0 right-0 h-3 w-3 bg-status-online rounded-full border-2 border-background" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{conv.otherUser?.username}</p>
                      {conv.lastMessage && (
                        <p className="text-sm text-muted-foreground truncate">
                          {conv.lastMessage}
                        </p>
                      )}
                    </div>
                    {conv.lastMessageAt && (
                      <span className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(conv.lastMessageAt), {
                          addSuffix: true,
                        })}
                      </span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-muted-foreground">
                No conversations yet
              </div>
            )}
          </ScrollArea>
        </div>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col">
          {selectedConversation && selectedConv ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={selectedConv.otherUser?.avatar} />
                    <AvatarFallback>
                      {selectedConv.otherUser?.username?.[0].toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{selectedConv.otherUser?.username}</p>
                    {isOnline && (
                      <p className="text-xs text-status-online">Online</p>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleStartCall("audio")}
                    data-testid="button-audio-call"
                  >
                    <Phone className="h-5 w-5" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => handleStartCall("video")}
                    data-testid="button-video-call"
                  >
                    <Video className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                {messagesLoading ? (
                  <div className="space-y-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Skeleton key={i} className="h-12 w-3/4" />
                    ))}
                  </div>
                ) : messages && messages.length > 0 ? (
                  <div className="space-y-4">
                    {messages.map((message) => {
                      const isSent = message.senderId === currentUser?._id;
                      return (
                        <div
                          key={message._id}
                          className={`flex ${isSent ? "justify-end" : "justify-start"}`}
                          data-testid={`message-${message._id}`}
                        >
                          <div
                            className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                              isSent
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted"
                            }`}
                          >
                            <p className="text-sm">{message.text}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center text-muted-foreground">
                    No messages yet. Say hi!
                  </div>
                )}
              </ScrollArea>

              {/* Message Input */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-border space-y-2">
                {selectedFile && (
                  <div className="flex items-center gap-2 bg-muted p-2 rounded">
                    <Paperclip className="h-4 w-4" />
                    <span className="text-sm flex-1 truncate">{selectedFile.name}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedFile(null)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                <div className="flex gap-2">
                  <input
                    type="file"
                    id="file-input"
                    onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                    className="hidden"
                    data-testid="input-file"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => document.getElementById("file-input")?.click()}
                    data-testid="button-attach"
                  >
                    <Paperclip className="h-5 w-5" />
                  </Button>
                  <Input
                    placeholder="Type a message..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    data-testid="input-message"
                  />
                  <Button type="submit" size="icon" data-testid="button-send-message">
                    <Send className="h-5 w-5" />
                  </Button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              Select a conversation to start chatting
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
