import QuizzesDao from "./dao";

export default function QuizRoutes(app) {
  const dao = QuizzesDao();

  const isStudent = (req) => req.session["currentUser"]?.role === "STUDENT";

  const findQuizzesForCourse = async (req, res) => {
    const { courseId } = req.params;
    const quizzes = isStudent(req)
      ? await dao.findPublishedQuizzesForCourse(courseId)
      : await dao.findQuizzesForCourse(courseId);
    res.json(quizzes);
  };
  const findQuizById = async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz || (isStudent(req) && !quiz.published)) {
      res.sendStatus(404);
      return;
    }
    res.json(quiz);
  };
  const createQuizForCourse = async (req, res) => {
    if (isStudent(req)) {
      res.sendStatus(403);
      return;
    }
    const { courseId } = req.params;
    const created = await dao.createQuiz({ ...req.body, course: courseId });
    res.json(created);
  };
  const updateQuiz = async (req, res) => {
    if (isStudent(req)) {
      res.sendStatus(403);
      return;
    }
    const status = await dao.updateQuiz(req.params.quizId, req.body);
    res.send(status);
  };
  const deleteQuiz = async (req, res) => {
    if (isStudent(req)) {
      res.sendStatus(403);
      return;
    }
    const status = await dao.deleteQuiz(req.params.quizId);
    res.send(status);
  };

  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.post("/api/courses/:courseId/quizzes", createQuizForCourse);
  app.get("/api/quizzes/:quizId", findQuizById);
  app.put("/api/quizzes/:quizId", updateQuiz);
  app.delete("/api/quizzes/:quizId", deleteQuiz);
}
