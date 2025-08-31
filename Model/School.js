import mongoose from "mongoose";

const schoolSchema = new mongoose.Schema(
  {
    schoolName: { type: String, required: true, trim: true },
    principalName: { type: String, required: true, trim: true },
    udiseNumber: { type: String, required: true, trim: true },
    schoolEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    schoolContactNumber: { type: String, required: true, trim: true },
    schoolAddressLine1: { type: String, required: true, trim: true },
    schoolAddressLine2: { type: String, trim: true },
    schoolCity: { type: String, required: true, trim: true },
    schoolState: { type: String, required: true, trim: true },
    schoolPinCode: { type: String, required: true, trim: true },
    schoolType: { type: String, required: true },
    status: { type: String, required: true, default: "pending" },
    agree: { type: Boolean, default: true },
    establishedYear: { type: String },
    website: { type: String, trim: true },
    description: { type: String, trim: true },
    schoolPhoto: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("School", schoolSchema);
