import mongoose from "mongoose";

const tradeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  asset: { type: String, required: true },
  volume: { type: Number, required: true },
  price: { type: Number, required: true },
  type: { type: String, enum: ["buy", "sell"], required: true },
  status: { type: String, enum: ["open", "closed"], default: "open" },
  profitLoss: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model("Trade", tradeSchema);
