# Local Development Guide

## Prerequisites

| Tool | Version | Notes |
|------|---------|-------|
| Node.js | ≥ 18 | |
| pnpm | ≥ 8 | `npm install -g pnpm` |
| Docker | any recent | For local MongoDB |

---

## 1. Clone & install

```bash
git clone git@github.com:SumitKumar2666/vigor-ayurveda.git
cd vigor-ayurveda
git checkout dev
pnpm install:all   # installs deps in apps/web and apps/api
```

---

## 2. Start MongoDB (Docker)

A pre-configured `docker-compose.yml` spins up MongoDB 7 locally:

```bash
docker compose up -d mongodb
```

This exposes MongoDB on `localhost:27017` with:
- **User:** `vigor`
- **Password:** `vigor123`
- **Database:** `vigor_ayurveda`

---

## 3. Configure environment variables

### API — `apps/api/.env`

Copy from the example and set the local MongoDB URI:

```bash
cp apps/api/.env.example apps/api/.env
```

Ensure `MONGODB_URI` points to the local Docker instance (not Atlas):

```env
NODE_ENV=development
PORT=3001

MONGODB_URI=mongodb://vigor:vigor123@localhost:27017/vigor_ayurveda?authSource=admin

JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=15m
REFRESH_SECRET=your-super-secret-refresh-key-change-in-production
REFRESH_EXPIRES_IN=7d

RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret

CORS_ORIGIN=http://localhost:5173
FRONTEND_URL=http://localhost:5173
```

> **Atlas vs local:** The `.env.example` shows a plain `localhost` URI.
> If you have an Atlas cluster, swap `MONGODB_URI` for your Atlas SRV string.

### Web — `apps/web/.env`

```bash
cp apps/web/.env.example apps/web/.env
```

Defaults (no changes needed for local dev):

```env
VITE_API_BASE_URL=http://localhost:3001/api/v1
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
```

---

## 4. Start the dev servers

Open two terminal tabs:

**Tab 1 — API (NestJS, port 3001)**
```bash
cd apps/api
npm run start:dev
```

**Tab 2 — Web (Vite/React, port 5173)**
```bash
cd apps/web
npm run dev
```

Or run both from the monorepo root in parallel:

```bash
pnpm dev   # runs pnpm --parallel --filter "./apps/**" dev
```

---

## 5. Verify everything is running

| Service | URL | Expected response |
|---------|-----|-------------------|
| Frontend | http://localhost:5173 | Vigor Ayurveda homepage |
| API health | http://localhost:3001/api/v1/health | `{"status":"ok", ...}` |

```bash
curl http://localhost:3001/api/v1/health
# {"status":"ok","timestamp":"...","uptime":...}
```

---

## 6. Available routes (frontend)

| Route | Page |
|-------|------|
| `/` | Home |
| `/shop` | Shop / product listing |
| `/product/:slug` | Product detail |
| `/cart` | Cart |
| `/checkout` | Checkout |
| `/account` | User account |
| `/admin` | Admin panel |

---

## 7. Seed data (optional)

```bash
cd apps/api
npm run seed
```

---

## 8. Other useful commands

```bash
# Run all tests
pnpm test

# Lint everything
pnpm lint

# Build for production
pnpm build

# Stop Docker MongoDB
docker compose down
```

---

## Troubleshooting

**Tailwind styles not applying (brand colors appear unstyled)**
- Make sure `apps/web/postcss.config.cjs` exists. Without it, Vite won't run Tailwind through PostCSS and no utility classes will be generated.
- After adding or changing `postcss.config.cjs` or `tailwind.config.ts`, restart the dev server completely (kill & re-run `npm run dev`).



**API fails to connect to MongoDB**
- Make sure Docker is running: `docker ps`
- Start MongoDB: `docker compose up -d mongodb`
- Confirm `MONGODB_URI` in `apps/api/.env` is the local URI (not Atlas SRV), especially if you're offline

**Port already in use**
- API: `lsof -i :3001 | grep LISTEN` then kill the PID
- Web: `lsof -i :5173 | grep LISTEN` then kill the PID

**pnpm not found**
```bash
npm install -g pnpm
```
