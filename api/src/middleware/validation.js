import { body, param, query, validationResult } from "express-validator";

export const validateErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: "Validation failed",
      details: errors.array(),
    });
  }
  next();
};

export const authValidation = {
  signup: [
    body("email").isEmail().withMessage("Valid email is required"),
    body("username")
      .isLength({ min: 3 })
      .trim()
      .withMessage("Username must be at least 3 characters"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("firstName").optional().trim(),
    body("lastName").optional().trim(),
  ],

  login: [
    body("username").exists().withMessage("Username is required"),
    body("password").exists().withMessage("Password is required"),
  ],
};

export const userValidation = {
  updateProfile: [
    body("username")
      .optional()
      .isLength({ min: 3 })
      .trim()
      .withMessage("Username must be at least 3 characters"),
    body("firstName").optional().trim(),
    body("lastName").optional().trim(),
    body("avatarUrl")
      .optional()
      .isURL()
      .withMessage("Avatar URL must be valid"),
  ],

  searchUsers: [
    query("q")
      .isString()
      .isLength({ min: 1 })
      .trim()
      .withMessage("Search query is required"),
  ],
};

export const messageValidation = {
  getConversation: [
    param("userId").isString().withMessage("User ID must be a string"),
  ],

  sendMessage: [
    body("receiverId")
      .isString()
      .notEmpty()
      .withMessage("Receiver ID is required"),
    body("content")
      .isString()
      .trim()
      .isLength({ min: 1, max: 1000 })
      .withMessage("Message content must be between 1 and 1000 characters"),
  ],
};
