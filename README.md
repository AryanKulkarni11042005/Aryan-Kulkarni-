# Aryan Kulkarni — Portfolio

A premium, editorial personal portfolio. Dark, typography-first, 90% monochrome with a single blue accent. Built as a real containerized system: React SPA, Express API, and an Nginx reverse proxy, all orchestrated with Docker Compose and deployed via GitHub Actions.

## Architecture

```
┌─────────────────────────────────────────────┐
│                nginx (edge, :80)            │
│   /api/* ──► backend      /* ──► frontend   │
└─────────────────────────────────────────────┘
        │                        │
┌───────▼────────┐      ┌────────▼─────────┐
│ backend        │      │ frontend         │
│ Express :4000  │      │ nginx + Vite dist│
│ GET /api/profile│     │ SPA fallback     │
└────────────────┘      └──────────────────┘
```

```
frontend/   React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion
backend/    Node.js + Express — serves GET /api/profile and /api/health
nginx/      nginx.conf (edge reverse proxy) + frontend.conf (static SPA server)
docker/     Dockerfiles for all three images
.github/    CI/CD — typecheck, build, smoke test, docker build, SSH deploy
```

## Run with Docker (production setup)

```bash
docker compose up --build
# → http://localhost
```

## Local development

```bash
# Terminal 1 — API on :4000
cd backend && npm install && npm run dev

# Terminal 2 — Vite dev server on :5173 (proxies /api → :4000)
cd frontend && npm install && npm run dev
```

## Deployment

The live site is hosted on **Render**, which builds the Docker image directly
from the connected branch on push. GitHub Actions does **not** publish the
site — it only validates that the build, typecheck, API smoke test, and Docker
images all succeed.

If a push looks like it did not take effect:

1. Confirm the Render service is set to auto-deploy from `main`.
2. In the Render dashboard, use **Clear build cache & deploy** — Render can
   otherwise reuse a cached image layer and keep serving an older JS bundle
   even though newly added static files (images, PDFs) appear updated.
3. Verify by comparing the asset hash in the page source against a local
   `npm run build --prefix frontend`; they should match.

Note: the compose file intentionally does not pin `image: ...:latest` tags,
since a fixed tag encourages hosts to reuse a stale image instead of
rebuilding from source.

## Data

Portfolio content lives in two files that must stay in sync:

- `frontend/src/data/profile.ts` — bundled snapshot, renders instantly
- `backend/src/data/profile.js` — served from `GET /api/profile`, wins at runtime

The frontend renders the bundled copy first, then refreshes from the API, so
the site still works when the backend is unreachable.
