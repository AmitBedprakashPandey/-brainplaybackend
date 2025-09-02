import mongoose from "mongoose";

const paymentDetailsSchema = new mongoose.Schema({
  paymentMode: { type: String, required: true },
  transactionId: { type: String, required: true },
  timestamp: { type: Number, required: true },
  amount: { type: Number, required: true },
  state: { type: String, required: true },
  splitInstruments: { type: Array, default: [] }
});

const metaInfoSchema = new mongoose.Schema({
  udf1: { type: String },
  udf2: { type: String }
});

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    state: { type: String, required: true },
    amount: { type: Number, required: true },
    expireAt: { type: Number, required: true },
    metaInfo: { type: metaInfoSchema },
    paymentDetails: [paymentDetailsSchema]
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
