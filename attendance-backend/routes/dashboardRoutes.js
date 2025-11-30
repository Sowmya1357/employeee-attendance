// backend/routes/dashboardRoutes.js
import express from "express";
import {
  employeeDashboard,
  managerDashboard,
  getDepartmentAttendance
} from "../controllers/dashboardController.js";
import { protect } from "../middleware/authMiddleware.js";
import { managerOnly } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/employee", protect, employeeDashboard);
router.get("/manager", protect, managerOnly, managerDashboard);

// NEW: department-wise attendance used by ManagerDashboard.jsx
router.get("/department-attendance", protect, managerOnly, getDepartmentAttendance);

export default router;
