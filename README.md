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
| `MONGODB_URI` | Yes | MongoDB connection string (Settings page) |
| `PORT` | No | Server port (default: `5000`; hosting platforms often set this automatically) |
| `NODE_ENV` | No | Set to `production` on hosted environments |
| `CLIENT_URL` | No | Allowed frontend origin for CORS (default: `http://localhost:5173`) |
| `OPENAI_API_KEY` | No | OpenAI API key for AI assessments; omit to use rule-based fallback |
| `OPENAI_MODEL` | No | Model name (default: `gpt-4o-mini`) |
| `VITE_API_URL` | No | API base URL for split frontend deploy (e.g. `https://api.example.com/api`) |

**Never commit `.env` or expose API keys in the frontend.** Copy `.env.example` to `.env` locally; on hosting platforms, set variables in the dashboard.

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

After `npm run build`, the Express server automatically serves `client/dist` when the build output exists (no extra config required).

## Deployment

### Recommended: single-server deploy (Render, Railway, Fly.io, etc.)

Deploy the full repo as one Node.js service. Express serves both the API and the built React app.

| Setting | Value |
|---------|-------|
| **Build command** | `npm run install:all && npm run build` |
| **Start command** | `npm run start --prefix server` |
| **Health check** | `GET /api/health` |

**Platform environment variables** (set in the hosting dashboard — do not commit these):

| Variable | Example |
|----------|---------|
| `MONGODB_URI` | `mongodb+srv://user:pass@cluster.mongodb.net/nextstepgermany` |
| `NODE_ENV` | `production` |
| `CLIENT_URL` | `https://your-app.onrender.com` |
| `OPENAI_API_KEY` | *(optional — leave unset for rule-based fallback)* |

**Steps:**

1. Create a [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and copy the connection string into `MONGODB_URI`.
2. Connect your GitHub repo to your hosting provider.
3. Set the build and start commands above.
4. Add the environment variables in the platform dashboard.
5. Deploy and verify:
   - `https://your-app.example.com/` loads the landing page
   - `https://your-app.example.com/api/health` returns `{"status":"ok"}`
   - `/readiness` returns an assessment (fallback works without `OPENAI_API_KEY`)

### Alternative: split deploy (Vercel + API host)

Use this only if the frontend and backend are on different domains.

1. **Backend** — deploy `server/` with the same env vars as above; set `CLIENT_URL` to your Vercel URL.
2. **Frontend** — deploy `client/` to Vercel/Netlify with build command `npm run build` and env var `VITE_API_URL=https://your-api.example.com/api`.

### Local production smoke test

```bash
cp .env.example .env   # configure MONGODB_URI
npm run install:all
npm start              # builds client, starts server on PORT (default 5000)
```

Open http://localhost:5000 and confirm the app and `/api/health` work.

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
