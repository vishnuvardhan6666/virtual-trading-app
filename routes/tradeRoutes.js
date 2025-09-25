import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import User from "../models/user.js";
import Trade from "../models/trade.js";

const router = express.Router();

// Place trade
router.post("/", protect, async (req, res) => {
  const { asset, volume, price, type } = req.body;
  const user = req.user;

  // Validate balance
  const cost = volume * price;
  if (type === "buy" && cost > user.balance) {
    return res.status(400).json({ message: "Insufficient balance" });
  }

  // Update balance & portfolio
  let updatedBalance = user.balance;
  const portfolio = user.portfolio || {};

  if (type === "buy") {
    updatedBalance -= cost;
    portfolio[asset] = (portfolio[asset] || 0) + volume;
  } else {
    if (!portfolio[asset] || portfolio[asset] < volume)
      return res.status(400).json({ message: "Insufficient asset quantity" });
    updatedBalance += cost;
    portfolio[asset] -= volume;
  }

  user.balance = updatedBalance;
  user.portfolio = portfolio;
  await user.save();

  // Record trade
  const trade = await Trade.create({ userId: user._id, asset, volume, price, type, status: "closed" });
  res.json({ trade, balance: user.balance, portfolio: user.portfolio });
});

// Get user trades
router.get("/", protect, async (req, res) => {
  const trades = await Trade.find({ userId: req.user._id });
  res.json(trades);
});

export default router;
