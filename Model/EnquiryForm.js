import mongoose from "mongoose";

const EnquiryFormSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    phone: { type: String, required: true, trim: true },
    userType: { type: String, required: true, trim: true },
    subject: { type: String, trim: true },
    message: { type: String, required: true, trim: true },
    status: { type: String, required: true, default: "pending" },
    statusmessage: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("enquiry", EnquiryFormSchema);
