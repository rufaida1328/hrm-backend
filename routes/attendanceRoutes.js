import express from "express";
const router = express.Router();

const {
  markAttendance,
  getAttendance,
  monthlyReport,
} = require("../controllers/attendanceController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, markAttendance);
router.get("/", protect, getAttendance);
router.get("/report/monthly", protect, monthlyReport);

module.exports = router;
