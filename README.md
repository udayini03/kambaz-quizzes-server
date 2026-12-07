# Kambaz Quizzes API

**CS 5610 Web Development · Fall 2026 · Final Project (Option 1: Kambaz Quizzes)**

The Node.js and Express API behind Kambaz Quizzes. It stores quizzes and student attempts in MongoDB, decides what each user may see from their session, and scores every attempt on the server.

| | Link |
| --- | --- |
| **Live API** | https://kambaz-quizzes-server-79a1.onrender.com |
| **Live site** | https://kambaz-quizzes-client-phi.vercel.app |
| **Client repo** (team, features, design guide) | https://github.com/udayini03/kambaz-quizzes-client |
| **Server repo** (this repo) | https://github.com/udayini03/kambaz-quizzes-server |

> Hosted on Render's free tier, which sleeps when idle. The first request after a quiet period can take up to a minute.

## Team

Venkata Sai Udayini Vedantham, Ratnesh Adesh Kherudkar and Jahnavi Umesh (CS5610 SEC 09).

## Built with

Node.js, Express, express-session, Mongoose and MongoDB Atlas, hosted on Render.

## Quiz API

| Method | Route | What it does | Who |
| --- | --- | --- | --- |
| GET | `/api/courses/:courseId/quizzes` | List a course's quizzes. Students only get published ones. | Everyone |
| POST | `/api/courses/:courseId/quizzes` | Create a quiz with default settings | Faculty |
| GET | `/api/quizzes/:quizId` | Get one quiz with its questions | Everyone (students: published only) |
| PUT | `/api/quizzes/:quizId` | Update a quiz, its questions or its published state | Faculty |
| DELETE | `/api/quizzes/:quizId` | Delete a quiz | Faculty |
| POST | `/api/quizzes/:quizId/attempts` | Submit answers. The server scores them, enforces the attempt limit and saves the attempt. | Signed-in student |
| GET | `/api/quizzes/:quizId/attempts/latest` | The signed-in user's most recent attempt | Signed-in student |
| GET | `/api/quizzes/:quizId/attempts/count` | How many attempts the signed-in user has used | Signed-in student |

The existing Kambaz routes for users, courses, enrollments, modules and assignments are unchanged.

## Data model

| Collection | Main fields |
| --- | --- |
| `quizzes` | course, title, description, published, quizType, assignmentGroup, shuffleAnswers, timeLimit, multipleAttempts, howManyAttempts, showCorrectAnswers, accessCode, oneQuestionAtATime, webcamRequired, lockQuestionsAfterAnswering, dueDate, availableDate, untilDate, **questions[]** |
| questions (inside a quiz) | type (multiple choice, true/false, fill in the blank), title, points, question, choices[] (text, correct), correctBoolean, possibleAnswers[] |
| `quizAttempts` | quiz, user, course, attemptNumber, answers[] (questionId, answer, correct), score, submittedAt |

A quiz's total points are the sum of its question points.

## Scoring rules

- **Multiple choice:** correct when the chosen answer is the one marked correct.
- **True / False:** correct when it matches the quiz's answer.
- **Fill in the blank:** correct when it matches any accepted answer, ignoring capital letters and extra spaces.
- A student gets **one** attempt, or up to **How Many Attempts** when Multiple Attempts is on. Further submissions are refused.

## Code structure

Each feature follows the same pattern as the rest of Kambaz: `schema.ts` (Mongoose schema), `model.ts` (model), `dao.ts` (database functions) and `routes.ts` (Express routes).

```
Kambaz/
├── Quizzes/        quiz CRUD, published-only for students, faculty-only changes
└── QuizAttempts/   submitting, scoring and counting attempts
index.ts            registers all routes, CORS and sessions
```
