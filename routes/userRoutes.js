import express from "express";
import User from "../models/user.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all users (admin)
router.get("/", protect, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Not authorized" });
  const users = await User.find().select("-password");
  res.json(users);
});

// Reset user balance
router.put("/:id/reset", protect, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Not authorized" });
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.balance = 10000;
  user.portfolio = {};
  await user.save();
  res.json({ message: "Balance reset", user });
});

export default router;
