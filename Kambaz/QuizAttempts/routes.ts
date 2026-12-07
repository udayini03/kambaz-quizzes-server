import AttemptsDao from "./dao";
import QuizzesDao from "../Quizzes/dao";

function isAnswerCorrect(question, answer) {
  if (question.type === "MULTIPLE_CHOICE") {
    return question.choices.some((choice) => choice._id === answer && choice.correct);
  }
  if (question.type === "TRUE_FALSE") {
    return String(question.correctBoolean) === answer;
  }
  const typed = answer.trim().toLowerCase();
  return question.possibleAnswers.some(
    (possible) => possible.trim() !== "" && possible.trim().toLowerCase() === typed,
  );
}

export default function QuizAttemptRoutes(app) {
  const dao = AttemptsDao();
  const quizzesDao = QuizzesDao();

  const submitAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const { quizId } = req.params;
    const quiz = await quizzesDao.findQuizById(quizId);
    if (!quiz || !quiz.published) {
      res.sendStatus(404);
      return;
    }
    const used = await dao.countAttempts(quizId, currentUser._id);
    const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
    if (used >= allowed) {
      res.status(403).json({ message: "No attempts left for this quiz." });
      return;
    }
    const given = req.body.answers || [];
    let score = 0;
    const answers = quiz.questions.map((question) => {
      const found = given.find((a) => a.questionId === question._id);
      const answer = found ? found.answer : "";
      const correct = isAnswerCorrect(question, answer);
      if (correct) {
        score += question.points;
      }
      return { questionId: question._id, answer, correct };
    });
    const attempt = await dao.createAttempt({
      quiz: quizId,
      user: currentUser._id,
      course: quiz.course,
      attemptNumber: used + 1,
      answers,
      score,
      submittedAt: new Date(),
    });
    res.json(attempt);
  };

  const findLatestAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempt = await dao.findLatestAttempt(req.params.quizId, currentUser._id);
    res.json(attempt);
  };

  const countAttempts = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const count = await dao.countAttempts(req.params.quizId, currentUser._id);
    res.json({ count });
  };

  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
  app.get("/api/quizzes/:quizId/attempts/latest", findLatestAttempt);
  app.get("/api/quizzes/:quizId/attempts/count", countAttempts);
}
