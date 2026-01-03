import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "../config/db.js";

// routes
import authRoutes from "../routes/authRoutes.js";
import employeeRoutes from "../routes/employeeRoutes.js";
import attendanceRoutes from "../routes/attendanceRoutes.js";
import payrollRoutes from "../routes/payrollRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ⚠️ MongoDB (serverless-safe)
let isConnected = false;
async function dbConnectOnce() {
  if (isConnected) return;
  await connectDB();
  isConnected = true;
}

// middleware to ensure DB connected
app.use(async (req, res, next) => {
  await dbConnectOnce();
  next();
});

// routes
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/payroll", payrollRoutes);

// test route
app.get("/api/test", (req, res) => {
  res.json({ message: "HRM Backend running on Vercel 🚀" });
});

export default app;   // ✅ NO app.listen()
