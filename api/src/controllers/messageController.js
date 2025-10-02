import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const messageController = {
  async getConversation(req, res) {
    try {
      const { userId } = req.params;
      const currentUserId = req.user.id;

      const messages = await prisma.message.findMany({
        where: {
          OR: [
            {
              senderId: currentUserId,
              receiverId: userId,
            },
            {
              senderId: userId,
              receiverId: currentUserId,
            },
          ],
        },
        include: {
          sender: {
            select: {
              id: true,
              username: true,
              firstName: true,
              lastName: true,
              avatarUrl: true,
            },
          },
          receiver: {
            select: {
              id: true,
              username: true,
              firstName: true,
              lastName: true,
              avatarUrl: true,
            },
          },
        },
        orderBy: {
          createdAt: "asc",
        },
      });
      console.log({ messages });
      res.json({ messages });
    } catch (error) {
      console.error("Get messages error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  },

  async sendMessage(req, res) {
    try {
      const { receiverId, content } = req.body;
      const senderId = req.user.id;

      const receiver = await prisma.user.findUnique({
        where: { id: receiverId },
      });

      if (!receiver) {
        return res.status(404).json({ error: "Receiver not found" });
      }

      const message = await prisma.message.create({
        data: {
          content,
          senderId,
          receiverId,
        },
        include: {
          sender: {
            select: {
              id: true,
              username: true,
              firstName: true,
              lastName: true,
              avatarUrl: true,
            },
          },
          receiver: {
            select: {
              id: true,
              username: true,
              firstName: true,
              lastName: true,
              avatarUrl: true,
            },
          },
        },
      });

      res.status(201).json({ message });
    } catch (error) {
      console.error("Send message error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  },

  async getConversations(req, res) {
    try {
      const userId = req.user.id;

      const conversations = await prisma.$queryRaw`
        WITH latest_messages AS (
          SELECT 
            CASE 
              WHEN "senderId" = ${userId} THEN "receiverId"
              ELSE "senderId"
            END as other_user_id,
            MAX("createdAt") as last_message_time
          FROM msg_messages 
          WHERE "senderId" = ${userId} OR "receiverId" = ${userId}
          GROUP BY other_user_id
        )
        SELECT 
          u.id,
          u.username,
          u."firstName",
          u."lastName",
          u."avatarUrl",
          lm.last_message_time
        FROM latest_messages lm
        JOIN msg_users u ON u.id = lm.other_user_id
        ORDER BY lm.last_message_time DESC
      `;

      res.json({ conversations });
    } catch (error) {
      console.error("Get conversations error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  },
};
