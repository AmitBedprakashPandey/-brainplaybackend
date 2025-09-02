import mongoose from "mongoose";

const examSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    duration: { type: String, required: true }, // in minutes
    totalQuestions: { type: String, required: true },
    perQuestionMarks: { type: String },
    negativeMarks: { type: String },
    price: { type: String, required: true },
    examImage: { type: String, required: true, trim: true },
    examType: { type: String, required: true },
    category: { type: String, required: true, trim: true },
    syllabusPdf: { type: String, default: "" },
    subject: { type: String, required: true },
    passingMarks: { type: String, required: true },
    totalMarks: { type: String, required: true },
    lastregistereddate: { type: Date },
    examDate: { type: Date },
    examEndDate: { type: Date },
    status: { type: Boolean, required: true, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Exam", examSchema);
