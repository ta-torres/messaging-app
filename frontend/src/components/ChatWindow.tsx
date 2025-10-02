import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router";
import { useForm } from "react-hook-form";
import { api } from "../lib/api";
import { useAuth } from "../hooks/useAuth";
import { useSocket } from "../contexts/SocketContext";
import type { Message, User } from "../types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, User as UserIcon } from "lucide-react";

interface MessageFormData {
  content: string;
}

const ChatWindow = () => {
  const { userId } = useParams<{ userId: string }>();
  const { user: currentUser } = useAuth();
  const { sendMessage, onNewMessage, onMessageSent } = useSocket();
  const [messages, setMessages] = useState<Message[]>([]);
  const [otherUser, setOtherUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { register, handleSubmit, reset, watch } = useForm<MessageFormData>();
  const messageContent = watch("content", "");

  useEffect(() => {
    if (userId) {
      fetchMessages();
    }
  }, [userId]);

  // ...funciona?
  useEffect(() => {
    const onNewMessageCleanup = onNewMessage((message) => {
      if (message.senderId === userId) {
        setMessages((prev) => [...prev, message]);
      }
    });

    const onMessageSentCleanup = onMessageSent((message) => {
      if (message.receiverId === userId) {
        setMessages((prev) => [...prev, message]);
      }
    });

    return () => {
      onNewMessageCleanup?.();
      onMessageSentCleanup?.();
    };
  }, [userId, onNewMessage]);

  const fetchMessages = async () => {
    if (!userId) return;

    setLoading(true);
    try {
      const response = await api.messages.getConversation(userId);
      if (response.ok) {
        const data = await response.json();
        setMessages(data.messages || []);
      }

      await fetchOtherUserInfo();
    } catch (error) {
      console.error("Error fetching messages:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOtherUserInfo = async () => {
    if (!userId) return;

    try {
      const userResponse = await api.users.getUserById(userId);

      if (userResponse.ok) {
        const userData = await userResponse.json();
        setOtherUser(userData.user);
      }
    } catch (error) {
      console.error("Error fetching other user info:", error);
    }
  };

  const onSubmit = (data: MessageFormData) => {
    if (!userId || !data.content.trim()) return;

    sendMessage(userId, data.content.trim());
    reset();
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!userId) {
    return (
      <div className="flex flex-1 items-center justify-center bg-white">
        <div className="text-center text-gray-500">
          <h3 className="mb-2 text-lg font-medium">Select a conversation</h3>
          <p>Choose someone to start chatting</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center bg-white">
        <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col bg-white">
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            {otherUser?.avatarUrl ? (
              <img
                className="h-10 w-10 rounded-full"
                src={otherUser.avatarUrl}
                alt={otherUser.username}
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-300">
                <UserIcon className="h-5 w-5 text-gray-600" />
              </div>
            )}
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900">
              {otherUser?.firstName && otherUser?.lastName
                ? `${otherUser.firstName} ${otherUser.lastName}`
                : otherUser?.username || "Unknown User"}
            </h3>
            <p className="text-sm text-gray-500">@{otherUser?.username}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="py-8 text-center text-gray-500">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((message) => {
            const isCurrentUser = message.senderId === currentUser?.id;
            return (
              <div
                key={message.id}
                className={`flex ${isCurrentUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs rounded-lg px-4 py-2 lg:max-w-md ${
                    isCurrentUser
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-900"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p
                    className={`mt-1 text-xs ${
                      isCurrentUser ? "text-blue-100" : "text-gray-500"
                    }`}
                  >
                    {formatTime(message.createdAt)}
                  </p>
                </div>
              </div>
            );
          })
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-gray-200 p-4">
        <form onSubmit={handleSubmit(onSubmit)} className="flex space-x-2">
          <Input
            {...register("content", { required: true })}
            placeholder="Type a message..."
            className="flex-1"
            autoComplete="off"
          />
          <Button type="submit" disabled={!messageContent.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;
