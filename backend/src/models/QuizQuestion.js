import mongoose from "mongoose";

const optionSchema = new mongoose.Schema({
  text: String,
  stream: String,   // Science | Commerce | Arts | Vocational
  weight: Number
});

const quizQuestionSchema = new mongoose.Schema({
  question: String,
  category: {
    type: String,
    enum: ["interest", "aptitude"]
  },
  options: [optionSchema]
});

export default mongoose.model("QuizQuestion", quizQuestionSchema);
