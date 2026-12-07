# Kambaz Quizzes (server)

Node.js, Express and MongoDB API for the Kambaz Quizzes final project (CS 5610, Fall 2026).
Client repo, live site and team: https://github.com/udayini03/kambaz-quizzes-client

## Run locally

```bash
npm install
cp .env.example .env   # then edit the values
npm run dev            # http://localhost:4000
```

`.env` values:

| Name | Example |
| --- | --- |
| `DATABASE_CONNECTION_STRING` | `mongodb://127.0.0.1:27017/kambaz` or an Atlas URL |
| `CLIENT_URL` | `http://localhost:3000` locally, the Vercel URL in production |
| `SESSION_SECRET` | any long random string |
| `SERVER_ENV` | `development` locally; leave unset on Render |

## Quiz API

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/courses/:courseId/quizzes` | A course's quizzes (students: published only) |
| POST | `/api/courses/:courseId/quizzes` | Create a quiz (faculty) |
| GET | `/api/quizzes/:quizId` | One quiz with its questions |
| PUT | `/api/quizzes/:quizId` | Update a quiz (faculty) |
| DELETE | `/api/quizzes/:quizId` | Delete a quiz (faculty) |
| POST | `/api/quizzes/:quizId/attempts` | Submit an attempt; scored on the server, attempt limit enforced |
| GET | `/api/quizzes/:quizId/attempts/latest` | The signed-in user's last attempt |
| GET | `/api/quizzes/:quizId/attempts/count` | How many attempts the signed-in user has used |

Code: `Kambaz/Quizzes/` and `Kambaz/QuizAttempts/` (schema, model, dao, routes).
