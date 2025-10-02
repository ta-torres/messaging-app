import express from "express";
import passport from "passport";
import { authController } from "../controllers/authController.js";
import { authValidation } from "../middleware/validation.js";
import { validateErrors } from "../middleware/validation.js";

const router = express.Router();

router.post(
  "/signup",
  authValidation.signup,
  validateErrors,
  authController.signup
);
router.post(
  "/login",
  authValidation.login,
  validateErrors,
  authController.login
);

export default router;
