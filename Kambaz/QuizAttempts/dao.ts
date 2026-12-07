import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function QuizAttemptsDao() {
  function createAttempt(attempt) {
    return model.create({ ...attempt, _id: uuidv4() });
  }
  function countAttempts(quizId, userId) {
    return model.countDocuments({ quiz: quizId, user: userId });
  }
  function findLatestAttempt(quizId, userId) {
    return model
      .findOne({ quiz: quizId, user: userId })
      .sort({ attemptNumber: -1 });
  }
  return { createAttempt, countAttempts, findLatestAttempt };
}
