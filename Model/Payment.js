const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, trim: true },
    studentName: { type: String, required: true, trim: true },
    studentEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    amount: { type: Number, required: true },
    currency: { type: String, required: true, trim: true },
    status: {
      type: String,
      required: true,
      enum: ["pending", "completed", "failed", "refunded"],
      default: "pending",
    },
    paymentMethod: {
      type: String,
      required: true,
      enum: ["credit_card", "debit_card", "bank_transfer", "paypal", "cash"],
    },
    transactionId: { type: String, required: true, trim: true, unique: true },
    description: { type: String, required: true, trim: true },
    dueDate: { type: String, required: true },
    paidDate: { type: String },
    invoiceNumber: { type: String, required: true, trim: true, unique: true },
    category: { type: String, required: true, trim: true },
    schoolId: { type: String, required: true, trim: true },
    schoolName: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);