import mongoose from "mongoose";
const quizAttemptSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, ref: "QuizModel" },
    user: { type: String, ref: "UserModel" },
    course: { type: String, ref: "CourseModel" },
    attemptNumber: Number,
    answers: [{ questionId: String, answer: String, correct: Boolean }],
    score: Number,
    submittedAt: Date,
  },
  { collection: "quizAttempts" },
);
export default quizAttemptSchema;
