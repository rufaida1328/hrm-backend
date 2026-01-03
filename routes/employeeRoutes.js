import express from "express";
const router = express.Router();

// Controllers
import {
  addEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee,
  updateEmployeeRole
} from "../controllers/employeeController.js";

// Middlewares
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

// Routes
router.post("/", protect, authorizeRoles("Admin", "HR"), addEmployee);
router.get("/", protect, getEmployees);
router.put("/:id", protect, authorizeRoles("Admin", "HR"), updateEmployee);
router.delete("/:id", protect, authorizeRoles("Admin"), deleteEmployee);
router.put("/:id/role", protect, authorizeRoles("Admin"), updateEmployeeRole);

export default router;
