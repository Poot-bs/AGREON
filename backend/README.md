# AGREON Backend API

Production-ready NestJS backend for the AGREON Smart Agriculture Platform.

## Stack

- **NestJS** — modular API framework
- **PostgreSQL** — primary database
- **Prisma** — ORM & migrations
- **JWT** — access + refresh tokens
- **Socket.io** — real-time events
- **bcrypt** — password hashing
- **class-validator** — input validation

## Quick Start

```bash
cd backend
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run start:dev
```

API base URL: `http://localhost:3001/api/v1`

## Environment

Copy `.env.example` to `.env` and configure:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_ACCESS_SECRET` | Access token secret (min 32 chars) |
| `JWT_REFRESH_SECRET` | Refresh token secret |
| `CORS_ORIGIN` | Frontend URL (default `http://localhost:5173`) |
| `PORT` | API port (default `3001`) |

## API Response Format

```json
{
  "success": true,
  "data": {},
  "message": "OK"
}
```

## Phase 1 — Implemented

### Auth (`/auth`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register user |
| POST | `/auth/login` | Login |
| POST | `/auth/refresh` | Refresh tokens |
| POST | `/auth/logout` | Revoke refresh token |

### Users (`/users`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users/me` | Get profile |
| PATCH | `/users/me` | Update profile |
| GET | `/users` | List users (admin) |
| PATCH | `/users/:id/role` | Update role (admin) |

### Farms (`/farms`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/farms` | Create farm |
| GET | `/farms` | List farms |
| GET | `/farms/:id` | Get farm details |
| PATCH | `/farms/:id` | Update farm |
| DELETE | `/farms/:id` | Delete farm |
| POST | `/farms/:id/recalculate-health` | Recalculate health score |

## Phase 2–4 — Scaffolded

| Module | Status |
|--------|--------|
| Fields | Scaffold (Phase 2) |
| Crops | Scaffold (Phase 2) |
| Sensors | Scaffold (Phase 2) |
| Irrigation | Scaffold (Phase 2) |
| AI | Mock logic + DB persistence |
| Analytics | Farm performance endpoint |
| Notifications | CRUD + read status |
| Realtime | Socket.io gateway |

## Demo Credentials

After seeding:

- **Farmer:** `yassine@agreon.ai` / `demo123`
- **Admin:** `admin@agreon.ai` / `demo123`

## Architecture

```
backend/src/
├── common/          guards, filters, interceptors, decorators
├── config/          environment configuration
├── database/        Prisma module
├── modules/
│   ├── auth/        JWT authentication
│   ├── users/       User management
│   ├── farms/       Farm CRUD + health score
│   ├── fields/      (Phase 2)
│   ├── crops/       (Phase 2)
│   ├── sensors/     (Phase 2)
│   ├── irrigation/  (Phase 2)
│   ├── ai/          AI service layer
│   ├── analytics/   Performance metrics
│   ├── notifications/
│   └── realtime/    WebSocket gateway
├── app.module.ts
└── main.ts
```

## WebSocket

Connect to `ws://localhost:3001/realtime`

Events:
- `sensor:update` — live sensor readings
- `irrigation:status` — irrigation state changes
- `ai:alert` — AI insight streaming
- `notification:new` — user notifications

Subscribe to a farm: emit `farm:subscribe` with `farmId`.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run start:dev` | Development with hot reload |
| `npm run build` | Production build |
| `npm run start:prod` | Run production build |
| `npm run prisma:migrate` | Run migrations |
| `npm run prisma:seed` | Seed demo data |
| `npm run prisma:studio` | Prisma Studio GUI |
