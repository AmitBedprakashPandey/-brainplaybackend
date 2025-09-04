import mongoose from "mongoose";

const participantSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    fatherName: { type: String, required: true },
    motherName: { type: String, required: true },
    dateOfBirth: { type: String, required: true },
    aadharNumber: { type: String, unique: true, sparse: true },
    addressLine1: { type: String, required: true },
    addressLine2: { type: String },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pinCode: { type: String, required: true },
    primaryPhone: { type: String, required: true },
    alternatePhone: { type: String },
    fatherPhone: { type: String },
    motherPhone: { type: String },
    email: { type: String, required: true, unique: true },
    gender: { type: String, required: true },
    schoolId: { type: String },
    schoolName: { type: String, required: true },
    principalName: { type: String },
    schoolContactNumber: { type: String },
    schoolEmail: { type: String },
    schoolAddressLine1: { type: String },
    schoolAddressLine2: { type: String },
    schoolCity: { type: String },
    schoolState: { type: String },
    schoolPinCode: { type: String },
    profilePhotoBase64: { type: String, default: null },
    sportsEvents: { type: [] },
    examsEvents: { type: [] },
    type: { type: String, required: true, default: "school" },
    initituteName: { type: String },
    intituteHead: { type: String },
    classStandard: { type: String, required: true },
    class: { type: String, required: true },
    status: { type: String, default: "pending" },
    reason: { type: String },
    agree: { type: Boolean, default: false },
    orderId:{type :String, required:true},
    book:{type:Boolean, default :false}
  },
  { timestamps: true }
);


export default mongoose.model("Participant", participantSchema);
