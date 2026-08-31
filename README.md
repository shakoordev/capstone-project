# NextStepGermany

AI-assisted study planning platform that helps international students understand and organize the process of applying to study in Germany.

## Features

- **Landing page** — explains the problem and links to the readiness check
- **Readiness assessment** — accessible form for academic and language profile
- **AI readiness analysis** — structured score (Low / Medium / High) with strengths, gaps, and next steps
- **Rule-based fallback** — works without an AI API key
- **Settings / profile** — validated account settings form (from round-two)
- **Loading and error states** — clear feedback during assessment generation

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, Vite, React Router |
| Backend | Node.js, Express |
| Database | MongoDB (Mongoose) — used for settings/profile |
| AI | OpenAI Chat Completions API (optional) |
| Tests | Vitest, Testing Library |

## Prerequisites

- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- npm

## Installation

```bash
git clone https://github.com/shakoordev/capstone-project.git
cd capstone-project
npm run install:all
```

## Environment Variables

Copy `.env.example` to `.env` in the project root:

```bash
cp .env.example .env
```

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | Yes | MongoDB connection string |
| `PORT` | No | Server port (default: `5000`) |
| `CLIENT_URL` | No | Frontend origin for CORS (default: `http://localhost:5173`) |
| `OPENAI_API_KEY` | No | OpenAI API key for AI assessments |
| `OPENAI_MODEL` | No | Model name (default: `gpt-4o-mini`) |
| `NODE_ENV` | No | Set to `production` for production builds |

**Never commit `.env` or expose API keys in the frontend.**

## Running Locally

Start both servers in development:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

Individual commands:

```bash
npm run dev:client   # Vite dev server only
npm run dev:server   # Express API only
```

## AI Integration

1. User submits the readiness form on `/readiness`.
2. The frontend sends a `POST` request to `/api/readiness/assess`.
3. The backend validates input, then:
   - If `OPENAI_API_KEY` is set, calls the OpenAI API with a structured JSON prompt.
   - If the key is missing or the AI call fails, returns a **rule-based fallback** assessment.
4. The response includes `readinessScore`, `strengths`, `missingRequirements`, `recommendedNextSteps`, and `source` (`ai` or `fallback`).

The API key stays on the server only.

## Testing

```bash
npm test
```

Runs Vitest for the client (settings form, readiness form, validation, and result rendering).

## Production Build

```bash
npm run build    # Build React app to client/dist
npm start        # Build + start Express (serves API + static frontend)
```

Set `NODE_ENV=production` in `.env` so Express serves the built frontend.

### Deployment (simple)

1. **MongoDB Atlas** — create a cluster and connection string.
2. **Backend host** (Render, Railway, Fly.io, etc.):
   - Set env vars from `.env.example`
   - Build command: `npm run install:all && npm run build`
   - Start command: `npm run start --prefix server` (with `NODE_ENV=production`)
3. **Alternative split deploy**:
   - Deploy frontend to Vercel/Netlify with `VITE_API_URL=https://your-api.example.com/api`
   - Deploy backend separately with CORS `CLIENT_URL` set to your frontend URL

## Known Limitations

- Settings use a demo user (no full login/register flow).
- Readiness assessments are not saved to the database.
- AI output quality depends on the model and prompt; always verify with official sources.
- GPA is validated on a 0–10 scale; users with 4.0-scale GPAs should convert or interpret results carefully.
- Rule-based fallback is a simplified heuristic, not official admission advice.

## Project Structure

```
capstone-project/
├── client/          # React frontend
├── server/          # Express API
├── .env.example     # Environment template
├── CLAUDE.md        # Development conventions
└── README.md
```

## Development

See [CLAUDE.md](CLAUDE.md) for conventions, commit format, and testing expectations.
