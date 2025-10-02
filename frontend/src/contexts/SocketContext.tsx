import { createContext, useContext, useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import type { Message } from "../types";

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  sendMessage: (receiverId: string, content: string) => void;
  onNewMessage: (callback: (message: Message) => void) => () => void;
  onMessageSent: (callback: (message: Message) => void) => () => void;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error("useSocket must be used within a SocketProvider");
  }
  return context;
};

interface SocketProviderProps {
  children: React.ReactNode;
  token?: string;
}

export const SocketProvider = ({ children, token }: SocketProviderProps) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!token) {
      if (socket) {
        socket.disconnect();
        setSocket(null);
        setIsConnected(false);
      }
      return;
    }

    const socketInstance = io(
      import.meta.env.VITE_API_URL?.replace("/api", "") ||
        "http://localhost:5000",
      {
        auth: { token },
      },
    );

    socketInstance.on("connect", () => {
      setIsConnected(true);
      console.log("Connected to server");
    });

    socketInstance.on("disconnect", () => {
      setIsConnected(false);
      console.log("Disconnected from server");
    });

    socketInstance.on("error", (error) => {
      console.error("Socket error:", error);
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, [token]);

  const sendMessage = (receiverId: string, content: string) => {
    if (socket && isConnected) {
      socket.emit("send_message", { receiverId, content });
    }
  };

  const onNewMessage = (callback: (message: Message) => void): (() => void) => {
    if (socket) {
      socket.on("new_message", (data) => callback(data.message));
      return () => socket.off("new_message");
    }
    return () => {};
  };

  const onMessageSent = (callback: (message: Message) => void) => {
    if (socket) {
      socket.on("message_sent", (data) => callback(data.message));
      return () => socket.off("message_sent");
    }
    return () => {};
  };

  const value = {
    socket,
    isConnected,
    sendMessage,
    onNewMessage,
    onMessageSent,
  };

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
};
