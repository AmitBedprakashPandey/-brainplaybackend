import mongoose from "mongoose";

// ✅ Question Schema
const QuestionSchema = new mongoose.Schema({
  questions: { type: String, required: true },
  option: { type: [String], required: true},
  answer: { type: String, required: true },
  duration: { type: Number, required: true },
});

// ✅ TestRoom Schema
const TestRoomSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    subject: { type: String, required: true },
    catagory: { type: String, required: true },
    duration: { type: Number, required: true },
    totalMarks: { type: Number, required: true },
    totalQuestion: { type: Number, required: true },
    negMarkPerQuestion: { type: Number, required: true },
    posMarkPerQuestion: { type: Number, required: true },
    examDate: { type: String, required: true }, // You can also store Date if you combine date+time
    examTime: { type: String, required: true },
    status: { type: String },
    questions: { type: [QuestionSchema], default: [] },
  },
  { timestamps: true }
);

export default  mongoose.model("testroom", TestRoomSchema);
