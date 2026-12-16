# Plainer

AI-powered collaborative workspace with a Drive-like file system, real-time chat, and an AI agent that can read/write/organize your files.

**Try Plainer in your browser.** [Open the Gantt template](https://plainer.app/templates/gantt-chart), choose **Try the sample calendar**, and add a task with a deadline. Refresh and reopen the task to verify its deadline. The sample needs no account.

[Get Plainer for iPhone](https://apps.apple.com/app/plainer-notes-and-planning/id6835037562) · [Get Plainer for iPad](https://apps.apple.com/app/plainer-notes-and-planning/id6835037562?platform=ipad) · [Get Plainer for Android on Google Play](https://play.google.com/store/apps/details?id=app.plainer.mobile&referrer=utm_source%3Dgithub%26utm_medium%3Dreadme%26utm_campaign%3Dplainer-android-guide).

## Try a note on iPhone or iPad

[Try a note in your browser](https://plainer.app/welcome/ipad-note?utm_source=github&utm_medium=readme&utm_campaign=plainer-ipad-browser-note). Write a line, reload, and reopen the note from **Drive**. Guest notes stay in this browser.

In the installed app, open Plainer as a guest and create a short fictional note in **Drive**. Close and reopen the app, then find the note in **Drive**.

Version 1.0.1 offers **Continue with Apple** and email sign-in. **Continue with Google** is available on iOS and iPadOS 17.4 or later. To try sync, sign in, create a second note, then open **Drive** on [plainer.app](https://plainer.app/signin) using the same account.

[Share iPhone or iPad feedback](https://plainer.app/contact?utm_source=github&utm_medium=readme&utm_campaign=plainer-ios-first-note) with your OS version and whether your note reopened.

## Try a note on Android

Create a short fictional note in Plainer’s guest workspace. Close and reopen the app, then find the note in Files. [Share Android feedback](https://plainer.app/contact?utm_source=github&utm_medium=readme&utm_campaign=plainer-android-first-note) with your Android version and whether the note reopened.

## Use Plainer from Gemini CLI

Search for `plainer-files` in the [official Gemini CLI extensions gallery](https://geminicli.com/extensions/).

```sh
gemini extensions install https://github.com/fainir/plainer-code
```

Start a new Gemini CLI session and run `/mcp auth plainer`. Sign in to Plainer in the browser, choose **Read files**, then select **Allow access**. Ask Gemini to list your Plainer files and open one you recognize. To edit files, choose **Edit files** and review changes before approving them.

The connection works on Plainer Free. The setup guide shows the scope choices and opens a sample dashboard. [Gemini setup](https://plainer.app/connections?client=gemini&utm_source=github&utm_medium=extension&utm_campaign=gemini_cli_extension)

## Use Plainer from Cline

Run this setup command in your terminal.

```sh
cline mcp add plainer --transport http https://plainer.app/mcp
```

Choose **OAuth**, leave the client ID blank and sign in to Plainer in your browser. Choose **Read files** to start, then ask Cline which files it can read. The connection is included on Plainer Free. [Cline setup and permissions](https://plainer.app/connections?client=cline&utm_source=github&utm_medium=readme&utm_campaign=plainer-cline-setup)

## Use Plainer from Claude

Open [Plainer in the Claude Directory](https://claude.ai/directory/plainer). For a first connection, choose **Connect**, sign in to your Plainer account and select **Read files**. Then select **Try in chat** and replace the starter message with the prompt in the [read-only board snapshot](#try-a-read-only-board-snapshot).

The connector works with Plainer Free. Choose **Edit files** when you want Claude to save a change. You can revoke access from Plainer’s Connections page. The [Claude setup guide](https://plainer.app/connections?client=claude&utm_source=github&utm_medium=readme&utm_campaign=plainer-files-claude) includes the server URL and instructions for a custom connection.

To load the bundled skill and connector in Claude Code for one session, run this from a local copy of this repository.

```sh
claude --plugin-dir ./plugins/plainer-files
```

In Claude Code, open `/mcp`, choose the Plainer server (`plugin:plainer-files:plainer`), then **Authenticate**. The [file connector release](https://github.com/fainir/plainer-code/releases/tag/plainer-files-v1.0.1) also includes the ChatGPT package.

## Build a source-linked wiki with Plainer

Use the [Plainer Static Wiki skill](plugins/plainer-files/skills/plainer-static-wiki/SKILL.md) from a current checkout of the plugin. It reads dated source notes, compiles Markdown topic pages with citations and keeps a change log. The fictional fixture shows an older rule and its replacement. The local tests verify both claims and their source links.

## Try a read-only board snapshot

Save the fictional sample as **board-status-snapshot.md**. In the guest workspace, choose **Upload files** and select the saved Markdown file. On a narrow screen, choose **New** and then **Upload files**. Check that the opened note says **10:00 UTC**. [Markdown sample](examples/board-status-snapshot.md) · [Open the guest workspace](https://plainer.app/try?utm_source=github&utm_medium=readme&utm_campaign=plainer-board-snapshot).

For the connected trial, upload the sample in a Plainer test account containing only sample files. Open [Plainer in Claude](https://claude.ai/directory/plainer) or install [Plainer in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6b02a77f555c8191b2b94b9a5d7888a8). Sign in to that test account and choose **Read files**. That grant covers files in the authorizing account. [File permissions](https://plainer.app/connections?client=chatgpt&utm_source=github&utm_medium=readme&utm_campaign=plainer-board-snapshot#mcp-access-title)

For an existing connection, confirm it uses the test account. In Plainer’s **Connected clients**, the client should say **Can read files**.

With Plainer enabled in the chat, ask “Read the note named board-status-snapshot in Plainer now. What is the capture time and the next step under Review the pilot guide?” Expect **10:00 UTC** and **Ask one reviewer to run the example**.

When you come back, change the capture time to **10:05 UTC** and the next step to **Collect the first review result** in Plainer. Ask the same question in a fresh chat with Plainer enabled and check both values. Then disconnect the client in **Connected clients** and verify that another fresh read fails.

### Use a Shark Board import file

If you already have the JSON used for a Shark Board agent import, you can turn that same file into a Markdown snapshot. From a local copy of this repository, run this with Node.js. [Shark Board import format](https://github.com/brick-24/ascii-kanban/blob/main/src/lib/agent-import.ts#L3-L25)

```sh
node examples/shark-board-snapshot.mjs board-import.json shark-board-snapshot.md
```

Choose a new output filename each time. The converter runs locally and writes the project name, lists, card titles and priorities. Review those fields before uploading the Markdown to Plainer. For a read-only remote trial, follow the steps above and use the generated note’s title, timestamp and one of its card titles. Generate a new snapshot when you have new import data.

### Move a Cocyrus Markdown export into Plainer

In a Cocyrus build that includes [Markdown export](https://github.com/cyrus-/cocyrus/pull/14), call **export_markdown** with **format** set to **document**, and provide a page or block ID. Save the JSON reply or its decoded Markdown export object as **cocyrus-export.json**.

From a local copy of this repository, run the command below. It copies the returned Markdown string locally to a new file with its line endings and whitespace intact. You can substitute the [fictional sample](examples/cocyrus-export-sample.json) for your export. The helper accepts up to 12 MB of JSON and 1.5 MB of Markdown. For a longer note, export a smaller subtree.

```sh
node examples/cocyrus-markdown-export.mjs cocyrus-export.json cocyrus-note.md
```

In Plainer, choose **Upload files** and open **cocyrus-note.md**. On a narrow screen, start with **New**. The note menu’s **Download** action saves a copy. [Open the guest workspace](https://plainer.app/try?utm_source=github&utm_medium=readme&utm_campaign=plainer-cocyrus-export).

For reading notes, [try the fictional per-book Markdown fixture](examples/pageflick-notebook-check.md) with Unicode, a highlighted passage and two source links.

For a migration check, [try a fictional Notion Markdown and CSV export](examples/notion-export-check.md) with two linked pages, a table and a picture.

For meeting notes, [try an original scratchpad and its separate reviewed draft](examples/samewave-meeting-note-check.md). Edit the draft and export both files to check that the original stays intact.

For focus reviews, [check a weekly Markdown report](examples/growthtimer-focus-report-check.md) against a dated sample, then annotate the exported file.

## Help test document scanning on iPhone and iPad

Use a physical iPhone or iPad and a fresh guest workspace. [Join the Plainer iOS beta on TestFlight](https://testflight.apple.com/join/bnXYWrVp).

1. Create a note with fictional text. In **All files**, choose **Scan document**. Cancel once and check that your note is still there.
2. Scan a sheet marked “Plainer camera test.” Save and open the result. Choose **Download original**, save the PDF to Files, and reopen it there to check that the whole page is readable.
3. Close and reopen Plainer. Check that both your note and scan are still there.

Tell us your device model, iOS version, TestFlight build, and the last step you reached. You can share screenshots of your fictional test through TestFlight’s **Send Beta Feedback**. [Send test feedback to Plainer](https://plainer.app/contact?utm_source=github&utm_medium=readme&utm_campaign=plainer-ios-beta).

### Check note sync between the beta and the web

Check whether a note saved in the beta opens with the same text on the web.

1. Sign in to the beta with your Plainer email and password so your test note can sync. If you’re new, choose **Create an account**, confirm your email, then return to the beta and sign in.
2. While signed in, create a note named **Beta sync check** with one line of fictional text.
3. On another device, sign in to Plainer on the web with the same account. Open **Beta sync check** from your files and compare the text. [Open Plainer on the web](https://plainer.app/signin).

Tell us whether the note opened with the same text on both devices. If it didn’t, include the last step you reached and the build number shown for Plainer in TestFlight. [Send sync feedback to Plainer](https://plainer.app/contact?utm_source=github&utm_medium=readme&utm_campaign=plainer-ios-beta).

## Tech Stack

**Backend:** Python 3.11, FastAPI, SQLAlchemy (async), PostgreSQL, Redis, Alembic migrations
**Frontend:** React 19, TypeScript, Vite, Tailwind CSS 4, Zustand, TanStack React Query, TipTap
**AI:** Anthropic Claude API with tool-use agent
**File Storage:** Local filesystem (dev) or S3 (production)

## Project Structure

```
plainer-code/
├── backend/
│   ├── app/
│   │   ├── agent/          # AI agent (system prompt, tools, orchestration)
│   │   ├── api/            # FastAPI route handlers
│   │   ├── models/         # SQLAlchemy models
│   │   ├── schemas/        # Pydantic request/response schemas
│   │   ├── services/       # Business logic (files, chat, sharing)
│   │   ├── storage/        # Storage backends (local, S3)
│   │   ├── websocket/      # WebSocket connection manager
│   │   ├── config.py       # Settings via env vars
│   │   ├── database.py     # Async engine + session
│   │   ├── dependencies.py # FastAPI dependency injection
│   │   └── main.py         # App entrypoint + WebSocket handler
│   ├── alembic/            # Database migrations
│   ├── Dockerfile
│   ├── pyproject.toml
│   └── alembic.ini
├── frontend/
│   ├── src/
│   │   ├── api/            # Axios client + API functions
│   │   ├── components/     # React components (drive, chat, auth)
│   │   ├── hooks/          # Custom hooks (WebSocket, auth)
│   │   ├── lib/            # Types, utilities
│   │   └── stores/         # Zustand state stores
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml      # Local dev infrastructure
└── .env.example
```

## Local Development

### Prerequisites

- Python 3.11+
- Node.js 20+
- Docker (for PostgreSQL and Redis)

### 1. Start Database & Redis

```bash
docker compose up postgres redis -d
```

This starts:
- PostgreSQL on port **5433** (mapped from container 5432)
- Redis on port **6380** (mapped from container 6379)

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -e ".[dev]"

# Copy env file and configure
cp ../.env.example .env
# Edit .env if needed (defaults work with docker compose)

# Run database migrations
alembic upgrade head

# Start the server
uvicorn app.main:app --reload --port 8000
```

The backend runs on `http://localhost:8000`.

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies `/api` requests to the backend.

### Environment Variables

See `.env.example` for all available variables. Key ones:

| Variable | Default | Description |
|---|---|---|
| `DATABASE_URL` | `postgresql+asyncpg://plainer:plainer_dev@localhost:5433/plainer` | PostgreSQL connection |
| `REDIS_URL` | `redis://localhost:6380` | Redis connection |
| `JWT_SECRET_KEY` | `change-me-to-a-random-secret-key` | JWT signing key (change in production) |
| `STORAGE_BACKEND` | `local` | `local` or `s3` |
| `CORS_ORIGINS` | `["http://localhost:5173"]` | JSON array of allowed origins |
| `VITE_API_URL` | _(empty, uses localhost:8000)_ | Backend URL for frontend (set in production) |

## Database Migrations

```bash
cd backend

# Apply all migrations
alembic upgrade head

# Create a new migration after model changes
alembic revision --autogenerate -m "description of change"

# Rollback one migration
alembic downgrade -1
```

## Production Deployment (Railway)

The app is deployed on [Railway](https://railway.app) as separate services in a single project.

### Services

| Service | Type | Description |
|---|---|---|
| **backend-v2** | Docker (from `backend/Dockerfile`) | FastAPI API + WebSocket server |
| **web** | Railpack (auto-detected Node.js) | Static SPA served by Caddy |
| **Postgres** | Railway managed | PostgreSQL database |
| **Redis** | Railway managed | Redis cache |

### How It Works

- **Backend** uses the `Dockerfile` in `backend/`. On startup it runs `alembic upgrade head` then starts uvicorn on `$PORT`.
- **Frontend** is auto-detected as a Node.js app by Railpack. It runs `npm run build` (which does `tsc -b && vite build`) and serves the `dist/` folder via Caddy.
- Both services are deployed via `railway up` from their respective directories.

### Deploying Changes

**First-time setup** (already done):

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Link to the project
railway link
# Select: plainer-code → production
```

**Deploy backend** (must run from `backend/` directory):

```bash
cd backend
railway up --service backend-v2 --ci
```

**Deploy frontend** (must run from `frontend/` directory):

```bash
cd frontend
railway up --service web --ci
```

**Deploy both at once (from project root):**

```bash
cd backend && railway up --service backend-v2 --detach && cd ../frontend && railway up --service web --detach
```

### Required Environment Variables on Railway

**backend-v2:**

| Variable | Value |
|---|---|
| `DATABASE_URL` | `postgresql://...(from Railway Postgres)` |
| `REDIS_URL` | `redis://...(from Railway Redis)` |
| `JWT_SECRET_KEY` | A random secret string |
| `CORS_ORIGINS` | `["https://your-frontend.up.railway.app","https://plainer.app","https://www.plainer.app"]` |
| `STORAGE_BACKEND` | `s3` |
| `S3_BUCKET_NAME` | Your S3 bucket name |
| `S3_ACCESS_KEY_ID` | Your AWS access key |
| `S3_SECRET_ACCESS_KEY` | Your AWS secret key |

**web:**

| Variable | Value |
|---|---|
| `VITE_API_URL` | `https://your-backend.up.railway.app` |

### Setting Variables via CLI

```bash
railway variable set KEY=VALUE --service backend-v2
railway variable set VITE_API_URL=https://backend-v2-production-96a1.up.railway.app --service web
```

### Checking Status

```bash
# All services
railway service status --all

# Logs
railway service logs --service backend-v2 --latest -n 50
railway service logs --service web --latest -n 50

# Build logs
railway service logs --service backend-v2 --build --latest -n 100
```

### Notes

- The `DATABASE_URL` on Railway uses `postgresql://` — the backend's `config.py` auto-converts it to `postgresql+asyncpg://` for async SQLAlchemy.
- `CORS_ORIGINS` must be a valid JSON array string (e.g. `["https://example.com"]`).
- The backend's Dockerfile uses `${PORT:-8000}` so Railway can assign its own port.
- After changing env vars, redeploy with `railway redeploy --service <name> --yes` or re-run `railway up`.
