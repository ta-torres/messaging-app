import express from "express";
import http from "http";
import { Server } from "socket.io";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("New client connected:", socket.id);

  // Handle incoming message
  socket.on("send_message", async (data) => {
    const { content, senderId } = data;

    // Save to DB
    const message = await prisma.message.create({
      data: {
        content,
        senderId,
      },
      include: {
        sender: true,
      },
    });

    // Broadcast to all clients
    io.emit("receive_message", message);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

/* let user = await prisma.user.create({
  data: {
    id: "user1",
    username: "Tom",
  },
});
console.log(user); */

server.listen(3001, () => {
  console.log("Server running on port 3001");
});
