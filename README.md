# Lumen — Full-stack SaaS landing page

Marketing site with a real backend. Waitlist signups and contact messages are saved on the server. In production, **one process** serves both the API and the built frontend so you can publish a single web service.

## Stack

- **Frontend:** Vite, React, TypeScript, Tailwind CSS
- **API:** Hono on Node
- **Storage:** JSON file store under `data/` (simple, durable, no native DB drivers)
- **Deploy:** Docker / Render / Fly.io / any Node host

## What works

| Feature | How |
|---------|-----|
| Waitlist signup | Hero + bottom CTA forms → `POST /api/waitlist` |
| Contact / sales | Contact section → `POST /api/contact` |
| Health check | `GET /api/health` (for hosts) |
| View leads | `GET /api/admin/leads` with `X-Admin-Key` header |
| View messages | `GET /api/admin/messages` with admin key |

Data is written to `data/store.json` (or `DATA_DIR/store.json`).

## Local development

```bash
cd saas-landing
npm install
cp .env.example .env   # optional if .env already exists
npm run dev
```

- **Site:** http://localhost:5173  
- **API:** http://localhost:3001  
- Vite proxies `/api` → the API during dev

### Smoke-test the API

```powershell
# Join waitlist
curl -X POST http://localhost:3001/api/waitlist `
  -H "Content-Type: application/json" `
  -d '{"email":"you@example.com","source":"curl"}'

# List leads (ADMIN_API_KEY from .env)
curl http://localhost:3001/api/admin/leads -H "X-Admin-Key: dev-admin-key-change-me"
```

## Production (single port)

```powershell
npm run build
$env:NODE_ENV="production"
npm start
```

Open http://localhost:3001 — static site + API together.

## Publish on the internet

### Option A — Render (recommended, free tier)

**Repo:** https://github.com/brearton/lumen-landing  

**One-click deploy:**  
https://render.com/deploy?repo=https://github.com/brearton/lumen-landing

Or manually:
1. Sign up / log in at [render.com](https://render.com) (GitHub login is fine).
2. **New → Blueprint** → select `brearton/lumen-landing`, or **New → Web Service** → connect that repo.
3. Use settings from `render.yaml` (build `npm install && npm run build`, start `npm start`).
4. Deploy. Health check: `/api/health`.
5. Open the `*.onrender.com` URL Render gives you.

### Option B — Fly.io

```bash
fly launch   # uses Dockerfile + fly.toml
fly secrets set ADMIN_API_KEY=your-long-secret NODE_ENV=production DATA_DIR=/data
fly deploy
```

Attach a volume for `/data` so signups survive restarts.

### Option C — Docker anywhere

```bash
docker build -t lumen-landing .
docker run -p 3001:3001 `
  -e NODE_ENV=production `
  -e ADMIN_API_KEY=your-secret `
  -e DATA_DIR=/data `
  -v lumen-data:/data `
  lumen-landing
```

## Environment variables

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default `3001`) |
| `ADMIN_API_KEY` | Secret for `/api/admin/*` |
| `NODE_ENV` | `development` or `production` |
| `DATA_DIR` | Folder for `store.json` (default `./data`) |

## Project layout

```
saas-landing/
  src/            React landing page + forms
  server/         Hono API + file store
  data/           Created at runtime (gitignored)
  Dockerfile      Production image
  render.yaml     Render blueprint
  fly.toml        Fly.io config
```

## Next upgrades (optional)

- Swap file store for Postgres/SQLite when you need multi-instance scale
- Wire transactional email (Resend/Postmark) on signup
- Add auth for a real product app behind the waitlist
