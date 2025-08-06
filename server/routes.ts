import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import {
  insertDiscSchema,
  insertDiscRequestSchema,
  insertMessageSchema,
  toggleUserDiscSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // User profile routes
  app.put("/api/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const updatedUser = await storage.updateUserProfile(userId, req.body);
      res.json(updatedUser);
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  app.get("/api/users/search", isAuthenticated, async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ message: "Query parameter required" });
      }
      const users = await storage.searchUsers(query);
      res.json(users);
    } catch (error) {
      console.error("Error searching users:", error);
      res.status(500).json({ message: "Failed to search users" });
    }
  });

  // Disc routes
  app.get("/api/discs", async (req, res) => {
    try {
      const discs = await storage.getApprovedDiscs();
      res.json(discs);
    } catch (error) {
      console.error("Error fetching discs:", error);
      res.status(500).json({ message: "Failed to fetch discs" });
    }
  });

  app.get("/api/discs/:id", async (req, res) => {
    try {
      const disc = await storage.getDisc(req.params.id);
      if (!disc) {
        return res.status(404).json({ message: "Disc not found" });
      }
      res.json(disc);
    } catch (error) {
      console.error("Error fetching disc:", error);
      res.status(500).json({ message: "Failed to fetch disc" });
    }
  });

  // User collection routes
  app.get("/api/my-collection", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userDiscs = await storage.getUserDiscs(userId);
      const stats = await storage.getUserCollectionStats(userId);
      res.json({ collection: userDiscs, stats });
    } catch (error) {
      console.error("Error fetching user collection:", error);
      res.status(500).json({ message: "Failed to fetch collection" });
    }
  });

  app.post("/api/my-collection/toggle", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const data = toggleUserDiscSchema.parse(req.body);
      await storage.toggleUserDisc(userId, data);
      res.json({ success: true });
    } catch (error) {
      console.error("Error toggling disc:", error);
      res.status(500).json({ message: "Failed to toggle disc" });
    }
  });

  // Disc request routes
  app.post("/api/disc-requests", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const requestData = insertDiscRequestSchema.parse({
        ...req.body,
        requestedBy: userId,
      });
      const request = await storage.createDiscRequest(requestData);
      res.json(request);
    } catch (error) {
      console.error("Error creating disc request:", error);
      res.status(500).json({ message: "Failed to create disc request" });
    }
  });

  app.get("/api/disc-requests/pending", isAuthenticated, async (req, res) => {
    try {
      const requests = await storage.getPendingDiscRequests();
      res.json(requests);
    } catch (error) {
      console.error("Error fetching disc requests:", error);
      res.status(500).json({ message: "Failed to fetch disc requests" });
    }
  });

  app.put("/api/disc-requests/:id/review", isAuthenticated, async (req: any, res) => {
    try {
      const reviewerId = req.user.claims.sub;
      const { status, adminNotes } = req.body;
      
      const request = await storage.reviewDiscRequest(
        req.params.id,
        reviewerId,
        status,
        adminNotes
      );

      // If approved, create the disc
      if (status === "approved") {
        await storage.createDisc({
          title: request.title,
          year: request.year || new Date().getFullYear(),
          description: request.description,
          isApproved: true,
          requestedBy: request.requestedBy,
          approvedBy: reviewerId,
        });
      }

      res.json(request);
    } catch (error) {
      console.error("Error reviewing disc request:", error);
      res.status(500).json({ message: "Failed to review disc request" });
    }
  });

  // Chat routes
  app.get("/api/conversations", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const conversations = await storage.getUserConversations(userId);
      res.json(conversations);
    } catch (error) {
      console.error("Error fetching conversations:", error);
      res.status(500).json({ message: "Failed to fetch conversations" });
    }
  });

  app.get("/api/conversations/:userId", isAuthenticated, async (req: any, res) => {
    try {
      const currentUserId = req.user.claims.sub;
      const otherUserId = req.params.userId;
      const messages = await storage.getConversation(currentUserId, otherUserId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching conversation:", error);
      res.status(500).json({ message: "Failed to fetch conversation" });
    }
  });

  // Initialize master disc data
  app.post("/api/admin/initialize-discs", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Sandro's real discography based on web-sourced data
      const sandroDiscs = [
        {
          title: "Rosa, Rosa",
          year: 1967,
          trackCount: 12,
          description: "Su mayor éxito comercial, vendió 2 millones de copias. Incluye la canción que lo catapultó al estrellato.",
          isApproved: true,
          requestedBy: userId,
          approvedBy: userId,
        },
        {
          title: "Quiero llenarme de ti",
          year: 1969,
          trackCount: 10,
          description: "Álbum que inspiró la película del mismo nombre. Marca su consolidación como estrella del rock en español.",
          isApproved: true,
          requestedBy: userId,
          approvedBy: userId,
        },
        {
          title: "Penumbras",
          year: 1970,
          trackCount: 11,
          description: "Uno de sus álbumes más recordados, con un sonido más maduro y letras profundas.",
          isApproved: true,
          requestedBy: userId,
          approvedBy: userId,
        },
        {
          title: "Dame fuego",
          year: 1971,
          trackCount: 9,
          description: "Álbum energético que demuestra su versatilidad entre rock y baladas románticas.",
          isApproved: true,
          requestedBy: userId,
          approvedBy: userId,
        },
        {
          title: "Porque yo te amo",
          year: 1972,
          trackCount: 10,
          description: "Combina su estilo romántico con elementos del rock, mostrando su evolución artística.",
          isApproved: true,
          requestedBy: userId,
          approvedBy: userId,
        },
        {
          title: "Tengo",
          year: 1973,
          trackCount: 12,
          description: "Incluye la canción rankeada #15 entre las 100 mejores del rock argentino por MTV y Rolling Stone.",
          isApproved: true,
          requestedBy: userId,
          approvedBy: userId,
        },
      ];

      for (const discData of sandroDiscs) {
        await storage.createDisc(discData);
      }

      res.json({ message: "Master disc catalog initialized successfully" });
    } catch (error) {
      console.error("Error initializing discs:", error);
      res.status(500).json({ message: "Failed to initialize discs" });
    }
  });

  const httpServer = createServer(app);

  // WebSocket setup for real-time chat
  const wss = new WebSocketServer({ server: httpServer, path: "/ws" });

  wss.on("connection", (ws: WebSocket, req) => {
    console.log("New WebSocket connection");

    ws.on("message", async (message) => {
      try {
        const data = JSON.parse(message.toString());
        
        if (data.type === "chat_message") {
          const messageData = insertMessageSchema.parse(data.payload);
          const savedMessage = await storage.sendMessage(messageData);
          
          // Broadcast to all connected clients (simplified - in production you'd want user-specific routing)
          wss.clients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
              client.send(JSON.stringify({
                type: "new_message",
                payload: savedMessage,
              }));
            }
          });
        }
      } catch (error) {
        console.error("WebSocket error:", error);
        ws.send(JSON.stringify({ type: "error", message: "Invalid message format" }));
      }
    });

    ws.on("close", () => {
      console.log("WebSocket connection closed");
    });
  });

  return httpServer;
}
