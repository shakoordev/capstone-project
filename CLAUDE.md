# CLAUDE.md

## Project Overview

This is an AI-assisted capstone project for **NextStepGermany** — a Germany study planning platform. The application is a full-stack MERN app with a settings form as the first implemented feature.

## Technology Stack

- Frontend: React 19 (Vite)
- Backend: Node.js / Express.js
- Database: MongoDB (Mongoose)
- Testing: Vitest, React Testing Library
- Version Control: Git and GitHub

## Project Structure

```
capstone-project/
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── components/settings/   # SettingsForm and styles
│       ├── hooks/                 # useSettings hook
│       ├── pages/                 # SettingsPage
│       ├── services/              # settingsApi (fetch wrappers)
│       ├── utils/                 # validation helpers
│       └── test/                  # Vitest setup
├── server/                 # Express API
│   ├── config/             # MongoDB connection
│   ├── controllers/        # Route handlers
│   ├── middleware/         # Request validation
│   ├── models/             # Mongoose schemas
│   └── routes/             # API route definitions
├── .env                    # Local environment (not committed)
└── .env.example            # Environment variable template
```

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local instance or Atlas)
- npm

### Setup

1. Copy `.env.example` to `.env` and set `MONGODB_URI`.
2. Install dependencies:

   ```bash
   npm run install:all
   ```

3. Start both servers:

   ```bash
   npm run dev
   ```

   - Client: http://localhost:5173
   - Server: http://localhost:5000

### Scripts

| Command | Description |
|---|---|
| `npm run install:all` | Install root, client, and server dependencies |
| `npm run dev` | Start client and server concurrently |
| `npm run dev:client` | Start Vite dev server only |
| `npm run dev:server` | Start Express server only |
| `npm run test` | Run client tests (Vitest) |
| `npm run build` | Build client for production |

## Environment Variables

Defined in `.env` at the project root. The server loads this file explicitly from `server/index.js`.

| Variable | Description |
|---|---|
| `PORT` | Server port (default: 5000) |
| `MONGODB_URI` | MongoDB connection string |
| `CLIENT_URL` | Allowed CORS origin (default: http://localhost:5173) |
| `VITE_API_URL` | Optional client API base URL (defaults to `/api` via Vite proxy) |

Never commit `.env` or hard-code secrets.

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `GET` | `/api/settings` | Load current user settings |
| `PUT` | `/api/settings` | Update settings (validated server-side) |

## Current Features

### Settings Form

Account settings with client- and server-side validation:

- **Fields:** Full Name, Email, Password, Confirm Password
- **Validation:** required fields, email format, password length (8+), password match
- **Accessibility:** associated labels, `aria-invalid`/`aria-describedby`, semantic HTML, keyboard navigation
- **Passwords:** hashed with bcryptjs before storage; never returned in API responses

Key files:

- `client/src/components/settings/SettingsForm.jsx` — form UI
- `client/src/utils/validation.js` — client validation logic
- `client/src/hooks/useSettings.js` — form state and save flow
- `server/middleware/validateSettings.js` — server validation rules

## Development Conventions

- Use clear and maintainable code.
- Follow existing project structure and conventions.
- Use meaningful variable and function names.
- Keep components modular and reusable.
- Validate user input on both client and server.
- Handle API errors properly.
- Never hard-code secrets or API keys.
- Store sensitive configuration in environment variables.
- Do not modify unrelated files when completing a task.
- Use ES modules (`"type": "module"`) in both client and server.

## Git Conventions

Use Conventional Commits.

Examples:

- `feat: add user authentication`
- `fix: resolve login validation issue`
- `docs: update project README`
- `refactor: improve API structure`
- `test: add settings form validation tests`

## AI Development Guidelines

Before making major changes:

1. Inspect the existing project structure.
2. Understand the relevant code.
3. Make the smallest appropriate change.
4. Explain important changes.
5. Avoid unnecessary dependencies.
6. Test changes where possible.

Preferred workflow: **explore/plan → implement → test → verify → review**.

When implementing features, provide or follow explicit requirements for fields, validation, accessibility, error messages, and test coverage. See `WORKFLOW.md` for notes on specification-driven vs vague AI prompts.

## Testing

Client tests live alongside source files (`*.test.js`, `*.test.jsx`) and run with Vitest.

Before considering a task complete:

- Check for syntax errors.
- Run `npm run test`.
- Test affected functionality manually.
- Verify API responses.
- Review changes with Git diff.

Test files:

- `client/src/utils/validation.test.js` — validation rules
- `client/src/components/settings/SettingsForm.test.jsx` — form UI and accessibility
- `client/src/hooks/useSettings.test.js` — save flow and submission behavior
