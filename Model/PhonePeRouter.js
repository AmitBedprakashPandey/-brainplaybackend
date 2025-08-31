import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  merchantOrderId: { type: String, required: true, unique: true },
  amount: { type: Number, required: true },
  status: { type: String, default: "INITIATED" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Payment", paymentSchema);
