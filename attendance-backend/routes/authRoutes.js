import express from "express";
import { register, login, getMe } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register); // [cite: 54]
router.post("/login", login); // [cite: 54]
router.get("/me", protect, getMe); // [cite: 54]

export default router;