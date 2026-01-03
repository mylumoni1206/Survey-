Server README

1. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies: `npm install`
3. Run dev server: `npm run dev`

API endpoints
- POST /api/auth/register { name, email, password }
- POST /api/auth/login { email, password }
- POST /api/surveys (auth) { title, description, questions }
- GET /api/surveys (auth)
- GET /api/surveys/:id
- POST /api/surveys/:id/responses { answers: [{ questionId, value }] }
- GET /api/surveys/:id/results (auth)

Realtime
- Socket.io: connects to the server and receives `new-response` events with { surveyId }
