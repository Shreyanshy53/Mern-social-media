import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import cookieParser from "cookie-parser";
import cors from "cors";

import authRoutes from "./routes/auth.routes";
import usersRoutes from "./routes/users.routes";
import postsRoutes from "./routes/posts.routes";
import storiesRoutes from "./routes/stories.routes";
import conversationsRoutes from "./routes/conversations.routes";
import notificationsRoutes from "./routes/notifications.routes";

interface WSClient extends WebSocket {
  userId?: string;
  isAlive?: boolean;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Middleware
  app.use(cookieParser());
  app.use(cors({
    origin: true,
    credentials: true,
  }));

  // API Routes
  app.use("/api/auth", authRoutes);
  app.use("/api/users", usersRoutes);
  app.use("/api/posts", postsRoutes);
  app.use("/api/stories", storiesRoutes);
  app.use("/api/conversations", conversationsRoutes);
  app.use("/api/notifications", notificationsRoutes);

  const httpServer = createServer(app);

  // WebSocket server for real-time features
  const wss = new WebSocketServer({ server: httpServer, path: "/ws" });

  // Store connected clients
  const clients = new Map<string, WSClient>();

  wss.on("connection", (ws: WSClient) => {
    console.log("New WebSocket connection");
    ws.isAlive = true;

    ws.on("pong", () => {
      ws.isAlive = true;
    });

    ws.on("message", (data) => {
      try {
        const message = JSON.parse(data.toString());

        switch (message.type) {
          case "authenticate":
            ws.userId = message.userId;
            clients.set(message.userId, ws);
            console.log(`User ${message.userId} authenticated via WebSocket`);
            
            // Send online users list
            broadcastOnlineUsers();
            break;

          case "message":
            // Handle chat message
            handleChatMessage(message, ws);
            break;

          case "typing":
            // Handle typing indicator
            handleTyping(message, ws);
            break;

          case "call-signal":
            // Handle WebRTC signaling
            handleCallSignal(message, ws);
            break;
        }
      } catch (error) {
        console.error("WebSocket message error:", error);
      }
    });

    ws.on("close", () => {
      if (ws.userId) {
        clients.delete(ws.userId);
        console.log(`User ${ws.userId} disconnected`);
        broadcastOnlineUsers();
      }
    });
  });

  // Heartbeat to detect dead connections
  const interval = setInterval(() => {
    wss.clients.forEach((ws: WSClient) => {
      if (ws.isAlive === false) {
        if (ws.userId) {
          clients.delete(ws.userId);
        }
        return ws.terminate();
      }

      ws.isAlive = false;
      ws.ping();
    });
  }, 30000);

  wss.on("close", () => {
    clearInterval(interval);
  });

  function broadcastOnlineUsers() {
    const onlineUserIds = Array.from(clients.keys());
    const message = JSON.stringify({
      type: "online-users",
      users: onlineUserIds,
    });

    wss.clients.forEach((client: WebSocket) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }

  function handleChatMessage(message: any, senderWs: WSClient) {
    const { recipientId, conversationId, text } = message;
    
    const recipientWs = clients.get(recipientId);
    if (recipientWs && recipientWs.readyState === WebSocket.OPEN) {
      recipientWs.send(
        JSON.stringify({
          type: "new-message",
          conversationId,
          senderId: senderWs.userId,
          text,
          timestamp: new Date(),
        })
      );
    }
  }

  function handleTyping(message: any, senderWs: WSClient) {
    const { recipientId, isTyping } = message;
    
    const recipientWs = clients.get(recipientId);
    if (recipientWs && recipientWs.readyState === WebSocket.OPEN) {
      recipientWs.send(
        JSON.stringify({
          type: "typing",
          userId: senderWs.userId,
          isTyping,
        })
      );
    }
  }

  function handleCallSignal(message: any, senderWs: WSClient) {
    const { recipientId, signal } = message;
    
    const recipientWs = clients.get(recipientId);
    if (recipientWs && recipientWs.readyState === WebSocket.OPEN) {
      recipientWs.send(
        JSON.stringify({
          type: "call-signal",
          from: senderWs.userId,
          signal,
        })
      );
    }
  }

  return httpServer;
}
