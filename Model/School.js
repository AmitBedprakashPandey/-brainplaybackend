const mongoose = require("mongoose");

const schoolSchema = new mongoose.Schema(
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
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    zipCode: { type: String, required: true, trim: true },
    principalName: { type: String, required: true, trim: true },
    principalEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    principalPhone: { type: String, required: true, trim: true },
    establishedYear: { type: Number, required: true },
    schoolType: {
      type: String,
      required: true,
      enum: ["public", "private", "charter"],
    },
    gradeRange: { type: String, required: true, trim: true },
    studentCount: { type: Number, required: true },
    teacherCount: { type: Number, required: true },
    status: {
      type: String,
      required: true,
      enum: ["active", "inactive", "pending"],
      default: "pending",
    },
    profilePhoto: { type: String, trim: true },
    website: { type: String, trim: true },
    description: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("School", schoolSchema);