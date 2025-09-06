import mongoose from "mongoose";

const examSchema = new mongoose.Schema(
  {
    studentid: { type: String, required: true, trim: true },
    to: { type: String, required: true },
    subject: { type: String, required: true },
    body: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("sendfees", examSchema);
