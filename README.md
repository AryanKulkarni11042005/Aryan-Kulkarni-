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
frontend/   React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion (routes: /, /projects)
backend/    Node.js + Express — serves GET /api/profile and /api/health
nginx/      nginx.conf (edge reverse proxy) + frontend.conf (static SPA server)
docker/     Dockerfiles for all three images
.github/    CI/CD — typecheck, build, smoke test, build + push images to Docker Hub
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

The live site (aryankulkarni.me) is a **Render service that pulls a prebuilt
image** from Docker Hub: `aryankulkarni11042005/portfolio-frontend:latest`.
That single nginx + SPA container serves every route (`/`, `/projects`) via
the `try_files ... /index.html` fallback in `nginx/frontend.conf`. The
backend and edge-nginx images are not deployed there; the frontend falls back
to its bundled data when `/api/profile` isn't JSON.

On every push to `main`, GitHub Actions builds all three images for
`linux/amd64` and pushes them to Docker Hub (and GHCR) as `:latest` and
`:<commit-sha>`. Render does not redeploy by itself. After CI goes green:

1. Render dashboard → the service → **Manual Deploy → Deploy latest reference**
   (or `curl -X POST "$RENDER_DEPLOY_HOOK"` if a deploy hook is configured).
2. Check https://aryankulkarni.me and https://aryankulkarni.me/projects.

To roll back, point the service's Image URL at a previous `:<commit-sha>` tag.

Manual build and push (skipping CI):

```bash
docker build --platform linux/amd64 -f docker/frontend.Dockerfile \
  -t aryankulkarni11042005/portfolio-frontend:latest .
docker push aryankulkarni11042005/portfolio-frontend:latest
```

## Data

Portfolio content lives in two files that must stay in sync:

- `frontend/src/data/profile.ts` — bundled snapshot, renders instantly
- `backend/src/data/profile.js` — served from `GET /api/profile`, wins at runtime
  (only accepted if it matches the current shape; the live Render deploy
  serves the bundled copy)

The frontend renders the bundled copy first, then refreshes from the API, so
the site still works when the backend is unreachable.
