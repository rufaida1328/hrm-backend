import express from "express";
const router = express.Router();

// ✅ controllers (ES module import)
import {
  loginUser,
  createUser,
  changePassword
} from "../controllers/authController.js";

// ✅ middlewares
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

// LOGIN
router.post("/login", loginUser);

// ✅ Admin creates HR/Admin
router.post(
  "/create-user",
  protect,
  authorizeRoles("Admin"),
  createUser
);

// LOGGED IN USER - CHANGE PASSWORD
router.put(
  "/change-password",
  protect,
  changePassword
);

export default router;
