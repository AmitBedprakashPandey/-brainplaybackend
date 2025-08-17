const mongoose = require("mongoose");

const participantSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    fatherName: { type: String, required: true, trim: true },
    motherName: { type: String, required: true, trim: true },
    dateOfBirth: { type: String, required: true },
    aadharNumber: { type: String, required: true, trim: true },
    addressLine1: { type: String, required: true, trim: true },
    addressLine2: { type: String, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    pinCode: { type: String, required: true, trim: true },
    primaryPhone: { type: String, required: true, trim: true },
    alternatePhone: { type: String, trim: true },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    gender: { type: String, required: true, trim: true },
    schoolName: { type: String, required: true, trim: true },
    principalName: { type: String, required: true, trim: true },
    schoolContactNumber: { type: String, required: true, trim: true },
    schoolEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    schoolAddressLine1: { type: String, required: true, trim: true },
    schoolAddressLine2: { type: String, trim: true },
    schoolCity: { type: String, required: true, trim: true },
    schoolState: { type: String, required: true, trim: true },
    schoolPinCode: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    participationType: { type: String, required: true, trim: true },
    sportsEvents: { type: [String], default: [] },
    profilePhoto: {
      type: String,
      validate: {
        validator: function (value) {
          if (!value) return true;
          return /^data:image\/(jpeg|jpg|png);base64,[A-Za-z0-9+/=]+$/.test(
            value
          );
        },
        message: "Invalid Base64 image format",
      },
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Participant", participantSchema);
