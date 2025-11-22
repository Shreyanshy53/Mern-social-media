import { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Mic, MicOff, Video, VideoOff, PhoneOff, Monitor, MonitorOff } from "lucide-react";
import type { User } from "@shared/schema";

interface VideoCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  otherUser: User;
  isIncoming?: boolean;
  onAccept?: () => void;
  onReject?: () => void;
}

export function VideoCallModal({
  isOpen,
  onClose,
  otherUser,
  isIncoming = false,
  onAccept,
  onReject,
}: VideoCallModalProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [callAccepted, setCallAccepted] = useState(!isIncoming);
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (callAccepted && localVideoRef.current) {
      navigator.mediaDevices
        .getUserMedia({ video: true, audio: true })
        .then((stream) => {
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = stream;
          }
        })
        .catch((error) => {
          console.error("Error accessing media devices:", error);
        });
    }
  }, [callAccepted]);

  const handleAccept = () => {
    setCallAccepted(true);
    onAccept?.();
  };

  const handleReject = () => {
    onReject?.();
    onClose();
  };

  const handleEndCall = () => {
    // Stop all media streams
    if (localVideoRef.current?.srcObject) {
      const stream = localVideoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
    }
    onClose();
  };

  const toggleMute = () => {
    if (localVideoRef.current?.srcObject) {
      const stream = localVideoRef.current.srcObject as MediaStream;
      stream.getAudioTracks().forEach((track) => {
        track.enabled = isMuted;
      });
      setIsMuted(!isMuted);
    }
  };

  const toggleVideo = () => {
    if (localVideoRef.current?.srcObject) {
      const stream = localVideoRef.current.srcObject as MediaStream;
      stream.getVideoTracks().forEach((track) => {
        track.enabled = isVideoOff;
      });
      setIsVideoOff(!isVideoOff);
    }
  };

  const toggleScreenShare = async () => {
    try {
      if (!isScreenSharing) {
        const screenStream = await navigator.mediaDevices.getDisplayMedia({
          video: true,
        });
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = screenStream;
        }
        setIsScreenSharing(true);
      } else {
        const userStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = userStream;
        }
        setIsScreenSharing(false);
      }
    } catch (error) {
      console.error("Error sharing screen:", error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="max-w-6xl h-[90vh] p-0 bg-black"
        data-testid="video-call-modal"
      >
        {isIncoming && !callAccepted ? (
          /* Incoming Call UI */
          <div className="h-full flex flex-col items-center justify-center gap-8 text-white">
            <Avatar className="h-32 w-32">
              <AvatarImage src={otherUser.avatar} />
              <AvatarFallback className="text-4xl">
                {otherUser.username[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="text-center">
              <h2 className="text-2xl font-heading font-semibold mb-2">
                {otherUser.fullName}
              </h2>
              <p className="text-muted-foreground">Incoming video call...</p>
            </div>
            <div className="flex gap-4">
              <Button
                size="lg"
                variant="destructive"
                onClick={handleReject}
                className="rounded-full px-8"
                data-testid="button-reject-call"
              >
                <PhoneOff className="h-5 w-5 mr-2" />
                Decline
              </Button>
              <Button
                size="lg"
                onClick={handleAccept}
                className="rounded-full px-8 bg-green-600 hover:bg-green-700"
                data-testid="button-accept-call"
              >
                <Video className="h-5 w-5 mr-2" />
                Accept
              </Button>
            </div>
          </div>
        ) : (
          /* Active Call UI */
          <div className="relative h-full">
            {/* Remote Video */}
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
              data-testid="remote-video"
            />

            {/* Local Video (Picture-in-Picture) */}
            <div className="absolute top-4 right-4 w-48 h-36 rounded-lg overflow-hidden border-2 border-white shadow-lg">
              <video
                ref={localVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
                data-testid="local-video"
              />
            </div>

            {/* Caller Info */}
            <div className="absolute top-4 left-4 flex items-center gap-3 bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2">
              <Avatar className="h-10 w-10">
                <AvatarImage src={otherUser.avatar} />
                <AvatarFallback>{otherUser.username[0].toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="text-white">
                <p className="font-semibold">{otherUser.fullName}</p>
                <p className="text-xs text-muted-foreground">In call</p>
              </div>
            </div>

            {/* Controls */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/50 backdrop-blur-sm rounded-full px-6 py-4">
              <Button
                size="icon"
                variant={isMuted ? "destructive" : "secondary"}
                onClick={toggleMute}
                className="rounded-full h-12 w-12"
                data-testid="button-toggle-mute"
              >
                {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </Button>

              <Button
                size="icon"
                variant={isVideoOff ? "destructive" : "secondary"}
                onClick={toggleVideo}
                className="rounded-full h-12 w-12"
                data-testid="button-toggle-video"
              >
                {isVideoOff ? (
                  <VideoOff className="h-5 w-5" />
                ) : (
                  <Video className="h-5 w-5" />
                )}
              </Button>

              <Button
                size="icon"
                variant={isScreenSharing ? "default" : "secondary"}
                onClick={toggleScreenShare}
                className="rounded-full h-12 w-12"
                data-testid="button-toggle-screen-share"
              >
                {isScreenSharing ? (
                  <MonitorOff className="h-5 w-5" />
                ) : (
                  <Monitor className="h-5 w-5" />
                )}
              </Button>

              <Button
                size="icon"
                variant="destructive"
                onClick={handleEndCall}
                className="rounded-full h-12 w-12"
                data-testid="button-end-call"
              >
                <PhoneOff className="h-5 w-5" />
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
