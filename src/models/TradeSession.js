import mongoose from "mongoose";

const TradeSessionSchema = new mongoose.Schema({
  tokenHash: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  expiresAt: { type: Date, required: true },
});

const TradeSession =
  mongoose.models.TradeSession ||
  mongoose.model("TradeSession", TradeSessionSchema, "trade_sessions");

export default TradeSession;
