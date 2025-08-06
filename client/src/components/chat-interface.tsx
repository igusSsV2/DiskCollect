import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Send } from "lucide-react";
import type { Message, User } from "@shared/schema";

interface ChatInterfaceProps {
  activeUser: User | null;
  onUserSelect: (user: User) => void;
}

export function ChatInterface({ activeUser, onUserSelect }: ChatInterfaceProps) {
  const { user: currentUser } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [ws, setWs] = useState<WebSocket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // WebSocket connection
  useEffect(() => {
    if (!currentUser) return;

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      console.log("WebSocket connected");
      setWs(socket);
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "new_message") {
        setMessages((prev) => [...prev, data.payload]);
      }
    };

    socket.onclose = () => {
      console.log("WebSocket disconnected");
      setWs(null);
    };

    return () => {
      socket.close();
    };
  }, [currentUser]);

  // Load conversation when active user changes
  useEffect(() => {
    if (activeUser && currentUser) {
      loadConversation(activeUser.id);
    }
  }, [activeUser, currentUser]);

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const loadConversation = async (userId: string) => {
    try {
      const response = await fetch(`/api/conversations/${userId}`, {
        credentials: "include",
      });
      if (response.ok) {
        const conversationMessages = await response.json();
        setMessages(conversationMessages);
      }
    } catch (error) {
      console.error("Error loading conversation:", error);
    }
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !activeUser || !currentUser || !ws) return;

    const messageData = {
      fromUserId: currentUser.id,
      toUserId: activeUser.id,
      content: newMessage.trim(),
    };

    // Send via WebSocket
    ws.send(
      JSON.stringify({
        type: "chat_message",
        payload: messageData,
      })
    );

    // Add to local messages immediately
    const tempMessage: Message = {
      id: Date.now().toString(),
      ...messageData,
      createdAt: new Date(),
    };
    setMessages((prev) => [...prev, tempMessage]);
    setNewMessage("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (!activeUser) {
    return (
      <Card className="h-[600px] flex items-center justify-center">
        <CardContent>
          <p className="text-gray-500 dark:text-gray-400 text-center">
            Selecciona un usuario para comenzar a chatear
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-[600px] flex flex-col">
      {/* Chat Header */}
      <CardHeader className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          {activeUser.profileImageUrl ? (
            <img
              src={activeUser.profileImageUrl}
              alt={activeUser.firstName || "Usuario"}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 bg-burgundy-600 rounded-full flex items-center justify-center text-white font-bold">
              {activeUser.firstName?.[0] || "U"}
            </div>
          )}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white">
              {activeUser.firstName} {activeUser.lastName}
            </h4>
            <p className="text-sm text-green-500">En línea</p>
          </div>
        </div>
      </CardHeader>

      {/* Chat Messages */}
      <CardContent className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 dark:text-gray-400 py-8">
            No hay mensajes aún. ¡Comienza la conversación!
          </div>
        ) : (
          messages.map((message) => {
            const isFromCurrentUser = message.fromUserId === currentUser?.id;
            return (
              <div
                key={message.id}
                className={`flex items-start gap-2 ${
                  isFromCurrentUser ? "justify-end" : ""
                }`}
              >
                {!isFromCurrentUser && (
                  <img
                    src={
                      activeUser.profileImageUrl ||
                      `https://api.dicebear.com/7.x/initials/svg?seed=${activeUser.firstName}`
                    }
                    alt={activeUser.firstName || "Usuario"}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                )}
                <div
                  className={`rounded-lg p-3 max-w-[80%] ${
                    isFromCurrentUser
                      ? "bg-burgundy-600 text-white"
                      : "bg-gray-100 dark:bg-gray-700"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <span
                    className={`text-xs ${
                      isFromCurrentUser
                        ? "text-burgundy-200"
                        : "text-gray-500 dark:text-gray-400"
                    }`}
                  >
                    {new Date(message.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                {isFromCurrentUser && (
                  <div className="w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {currentUser?.firstName?.[0] || "U"}
                  </div>
                )}
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </CardContent>

      {/* Chat Input */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Escribe un mensaje..."
            className="flex-1"
          />
          <Button
            onClick={sendMessage}
            disabled={!newMessage.trim()}
            className="bg-burgundy-600 hover:bg-burgundy-700 text-white"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
