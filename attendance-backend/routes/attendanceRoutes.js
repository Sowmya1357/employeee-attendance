import express from "express";
import {
  checkIn,
  checkOut,
  myHistory,
  mySummary,
  allEmployees,
  exportCSV // NEW
} from "../controllers/attendanceController.js";
import { protect } from "../middleware/authMiddleware.js";
import { managerOnly } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Employee Routes
router.post("/checkin", protect, checkIn); // [cite: 55]
router.post("/checkout", protect, checkOut); // [cite: 57]
router.get("/my-history", protect, myHistory); // [cite: 57]
router.get("/my-summary", protect, mySummary); // [cite: 59]

// Manager Routes
router.get("/all", protect, managerOnly, allEmployees); // [cite: 62] (View all employees attendance)
router.get("/export", protect, managerOnly, exportCSV); // [cite: 62] (Export CSV)

export default router;
