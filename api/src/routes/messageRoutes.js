import express from "express";
import { messageController } from "../controllers/messageController.js";
import { messageValidation } from "../middleware/validation.js";
import { validateErrors } from "../middleware/validation.js";
import { authenticateJWT } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/conversation/:userId",
  authenticateJWT,
  messageValidation.getConversation,
  validateErrors,
  messageController.getConversation
);
router.post(
  "/send",
  authenticateJWT,
  messageValidation.sendMessage,
  validateErrors,
  messageController.sendMessage
);
router.get(
  "/conversations",
  authenticateJWT,
  messageController.getConversations
);

export default router;
