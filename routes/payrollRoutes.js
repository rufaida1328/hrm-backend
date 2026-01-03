import express from "express";
const router = express.Router();

// Controllers
import {
  markAttendance,
  getAttendance,
  monthlyReport,
} from "../controllers/attendanceController.js";

// Middlewares
import { protect } from "../middleware/authMiddleware.js";

// Routes
router.post("/", protect, markAttendance);
router.get("/", protect, getAttendance);
router.get("/report/monthly", protect, monthlyReport);

export default router;
