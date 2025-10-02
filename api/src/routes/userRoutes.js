import express from "express";
import { userController } from "../controllers/userController.js";
import { userValidation } from "../middleware/validation.js";
import { validateErrors } from "../middleware/validation.js";
import { authenticateJWT } from "../middleware/auth.js";

const router = express.Router();

router.get("/profile", authenticateJWT, userController.getProfile);
router.put(
  "/profile",
  authenticateJWT,
  userValidation.updateProfile,
  validateErrors,
  userController.updateProfile
);
router.get(
  "/search",
  authenticateJWT,
  userValidation.searchUsers,
  validateErrors,
  userController.searchUsers
);

router.get("/:id", authenticateJWT, userController.getUserById);
router.get("/", authenticateJWT, userController.getAllUsers);

export default router;
