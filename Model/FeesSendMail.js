import mongoose from "mongoose";

const examSchema = new mongoose.Schema(
  {
    studentid: { type: String, required: true, trim: true },

    studentname: { type: String, trim: true, required: true },

    from: { type: String, required: true },
    to: { type: String, required: true },

    subject: { type: String, required: true },
    body: { type: String, required: true },
    status: { type: Boolean, required: true, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("sendfees", examSchema);
