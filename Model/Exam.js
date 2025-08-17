const mongoose = require("mongoose");

const examSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    duration: { type: Number, required: true }, // in minutes
    totalQuestions: { type: Number, required: true },
    perQuestionMarks: { type: [Number], required: true },
    markingType: { 
      type: String, 
      required: true,
      enum: ["negative", "no_negative"] 
    },
    negativeMarks: { type: Number },
    topicsCovered: { type: [String], required: true },
    price: { type: Number, required: true },
    currency: { type: String, required: true, trim: true },
    examImage: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    difficultyLevel: { 
      type: String, 
      required: true,
      enum: ["easy", "medium", "hard"] 
    },
    passingMarks: { type: Number, required: true },
    totalMarks: { type: Number, required: true },
    status: { 
      type: String, 
      required: true,
      enum: ["draft", "published", "archived"] 
    },
    registeredStudents: { type: Number, default: 0 },
    createdBy: { type: String, required: true, trim: true },
    examDate: { type: String },
    examTime: { type: String }
  },
  { timestamps: true }
);

// Add validation for negative marking
examSchema.pre("save", function (next) {
  if (this.markingType === "negative" && !this.negativeMarks) {
    return next(new Error("negativeMarks is required when markingType is negative"));
  }
  next();
});

module.exports = mongoose.model("Exam", examSchema);