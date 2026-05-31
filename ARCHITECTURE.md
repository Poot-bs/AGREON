# AGREON — Technical Architecture

> **System design for the AGREON Smart Agriculture Platform.**

**Version:** 1.0  
**Last Updated:** May 2026  
**Status:** Frontend implemented; backend planned

---

## 1. Architecture Overview

AGREON follows a **modular single-page application (SPA)** architecture today, evolving toward a **microservices-ready full-stack platform** as backend, IoT, and ML capabilities are added.

```mermaid
graph TB
    subgraph Client["Client Layer"]
        SPA[React SPA - Vite]
        PWA[Future Mobile PWA]
    end

    subgraph Gateway["API Gateway (Planned)"]
        GW[REST / GraphQL Gateway]
        WS[WebSocket Server]
    end

    subgraph Services["Backend Services (Planned)"]
        AUTH[Auth Service]
        FARM[Farm Service]
        IOT[IoT Ingestion]
        AI[AI/ML Service]
        WEATHER[Weather Service]
        NOTIFY[Notification Service]
    end

    subgraph Data["Data Layer (Planned)"]
        PG[(PostgreSQL + PostGIS)]
        TS[(TimescaleDB)]
        REDIS[(Redis Cache)]
        S3[(Object Storage)]
    end

    subgraph External["External Systems"]
        WAPI[Weather APIs]
        MQTT[MQTT Brokers]
        SAT[Satellite Providers]
    end

    SPA --> GW
    PWA --> GW
    GW --> AUTH
    GW --> FARM
    GW --> IOT
    GW --> AI
    GW --> WEATHER
    GW --> NOTIFY
    WS --> IOT
    FARM --> PG
    IOT --> TS
    AUTH --> REDIS
    AI --> S3
    WEATHER --> WAPI
    IOT --> MQTT
    AI --> SAT
```

---

## 2. Current State (Implemented)

### Frontend-Only Architecture

```
Browser
  └── React 19 SPA (Vite build)
        ├── React Router v7 (client-side routing)
        ├── Zustand stores (auth, theme, app UI, toasts)
        ├── Mock services (simulated async API)
        ├── Leaflet maps (client-side rendering)
        ├── Recharts (client-side charts)
        └── Static deploy (Vercel / Netlify / S3+CloudFront)
```

**Characteristics:**
- No backend dependency for demo operation
- Auth simulated via `authStore` with localStorage persistence
- All agricultural data from `src/services/mock/`
- Build output: static HTML/JS/CSS bundle (~1.1MB JS, optimization planned)

---

## 3. Frontend Architecture

### 3.1 Layer Model

| Layer | Responsibility | Location |
|-------|----------------|----------|
| **Pages** | Route entry points, data orchestration | `src/pages/` |
| **Features** | Domain-specific UI (dashboard command, fields) | `src/components/dashboard/`, `fields/` |
| **Layout** | App shell, navigation, global UI | `src/components/layout/` |
| **UI Primitives** | Reusable design system components | `src/components/ui/` |
| **State** | Global client state | `src/store/` |
| **Services** | Data access (mock → API) | `src/services/` |
| **Hooks** | Reusable React logic | `src/hooks/` |
| **Lib** | Utilities, themes, animations | `src/lib/` |
| **Types** | Shared TypeScript definitions | `src/types/` |
| **Styles** | Global tokens + feature CSS | `src/index.css`, `src/styles/` |

### 3.2 Routing Architecture

```typescript
// src/routes/index.tsx — conceptual structure
/                     → DashboardPage (protected)
/login                → LoginPage
/signup               → SignupPage
/forgot-password      → ForgotPasswordPage
/fields               → FieldsPage (protected)
/fields/new           → FieldFormPage (protected)
/fields/:id           → FieldDetailPage (protected)
/fields/:id/edit      → FieldFormPage (protected)
/ai-analysis          → AIAnalysisPage (protected)
/irrigation           → IrrigationPage (protected)
/analytics            → AnalyticsPage (protected)
/devices              → DevicesPage (protected)
/settings             → SettingsPage (protected)
```

**Route protection:**
- `AuthGuard` wraps protected routes
- Unauthenticated users redirect to `/login`
- Authenticated users on auth pages redirect to `/`

### 3.3 Layout Composition

```
DashboardLayout
├── ShellSidebar          # Grouped nav, farm switcher, AI scan CTA
├── ShellHeader           # Search, notifications, AI, user menu
├── CommandPalette        # Global ⌘K search (portal)
├── GlobalAIScan          # Full-farm AI modal
├── MainContent           # <Outlet /> for page routes
└── BottomNav             # Mobile primary navigation
```

CSS shell classes: `app-shell--agreon`, `app-shell--farmvista`

### 3.4 Component Architecture Principles

1. **Container/Presentational split** where data fetching differs from display
2. **Composition over inheritance** — small focused components
3. **Props interfaces** exported alongside components
4. **CSS co-location** — feature CSS files imported in `main.tsx`
5. **Lazy loading** for maps and heavy sections (IntersectionObserver)

### 3.5 Build & Bundle

| Tool | Purpose |
|------|---------|
| Vite 8 | Dev server + production build |
| TypeScript | Type checking (`tsc -b`) |
| Tailwind v4 | Utility-first CSS via `@tailwindcss/vite` |
| ESLint | Linting |

**Optimization roadmap:**
- Route-based code splitting (`React.lazy`)
- Vendor chunk separation
- Tree-shake Lucide icons (import individual icons)
- Dynamic import for Recharts on analytics pages only

---

## 4. Backend Architecture (Planned)

### 4.1 Service Decomposition

| Service | Responsibility | Tech (Recommended) |
|---------|----------------|-------------------|
| **API Gateway** | Routing, rate limit, auth validation | Kong / AWS API Gateway |
| **Auth Service** | Login, JWT, refresh, SSO | NestJS + PostgreSQL |
| **Farm Service** | Farms, fields, crops, zones | NestJS + PostGIS |
| **IoT Service** | Device registry, telemetry ingestion | Go + MQTT + TimescaleDB |
| **AI Service** | Inference, model serving, scan jobs | Python FastAPI + GPU workers |
| **Weather Service** | Forecast cache, alert rules | NestJS + Redis cache |
| **Notification Service** | Email, push, in-app alerts | Node.js + queue |
| **Report Service** | PDF/CSV generation | Node.js + headless Chrome |

### 4.2 API Design Principles

- **RESTful** resources with consistent naming (`/api/v1/fields`, `/api/v1/devices`)
- **JSON** request/response bodies
- **Pagination** via cursor or offset (`?page=1&limit=20`)
- **Filtering** via query params (`?status=warning&crop=olive`)
- **Versioning** in URL path (`/api/v1/`)
- **Error format:** `{ "error": { "code": "...", "message": "..." } }`
- **OpenAPI 3.0** spec maintained for client generation

### 4.3 Example API Endpoints

```
POST   /api/v1/auth/login
POST   /api/v1/auth/refresh
POST   /api/v1/auth/logout

GET    /api/v1/farms
POST   /api/v1/farms
GET    /api/v1/farms/:farmId/fields
POST   /api/v1/farms/:farmId/fields
PUT    /api/v1/fields/:fieldId
DELETE /api/v1/fields/:fieldId

GET    /api/v1/fields/:fieldId/metrics
GET    /api/v1/dashboard/summary

GET    /api/v1/irrigation/zones
POST   /api/v1/irrigation/zones/:zoneId/start
POST   /api/v1/irrigation/zones/:zoneId/stop

GET    /api/v1/devices
POST   /api/v1/devices
GET    /api/v1/devices/:deviceId/readings

POST   /api/v1/ai/scan
POST   /api/v1/ai/detect-disease
GET    /api/v1/ai/insights

GET    /api/v1/weather/forecast?lat=&lon=
GET    /api/v1/alerts
PATCH  /api/v1/alerts/:alertId/read
```

---

## 5. Database Architecture (Planned)

### 5.1 PostgreSQL + PostGIS (Primary)

**Core entities:**

```mermaid
erDiagram
    ORGANIZATION ||--o{ FARM : owns
    FARM ||--o{ FIELD : contains
    FIELD ||--o{ FIELD_POLYGON : has
    FIELD ||--o{ CROP_SEASON : tracks
    FIELD ||--o{ IRRIGATION_ZONE : has
    FARM ||--o{ DEVICE : registers
    DEVICE ||--o{ DEVICE_READING : produces
    USER ||--o{ FARM_MEMBERSHIP : belongs
    FIELD ||--o{ AI_SCAN : analyzed
    FIELD ||--o{ ALERT : triggers
```

**Key tables:**

| Table | Purpose |
|-------|---------|
| `users` | Account credentials, profile |
| `organizations` | Multi-tenant root (Phase 5) |
| `farms` | Farm metadata, location |
| `fields` | Field properties, crop, status |
| `field_polygons` | PostGIS geometry (MULTIPOLYGON) |
| `crop_seasons` | Planting/harvest cycles |
| `irrigation_zones` | Zone config, schedules |
| `devices` | IoT device registry |
| `alerts` | System-generated notifications |
| `ai_scans` | Scan history and results |
| `audit_logs` | Change tracking (Phase 5) |

### 5.2 TimescaleDB (Time-Series)

| Hypertable | Data |
|------------|------|
| `sensor_readings` | Soil moisture, pH, temperature |
| `weather_observations` | Cached forecast points |
| `irrigation_events` | Start/stop, volume |
| `device_heartbeats` | Online status |

**Retention policy:** Raw data 90 days → hourly aggregates 2 years → daily aggregates indefinite

### 5.3 Redis (Cache & Sessions)

| Key pattern | Purpose |
|-------------|---------|
| `session:{userId}` | Active session metadata |
| `weather:{lat}:{lon}` | Forecast cache (15 min TTL) |
| `dashboard:{farmId}` | Aggregated dashboard cache |
| `ratelimit:{ip}` | API rate limiting |

### 5.4 Object Storage (S3)

| Bucket path | Contents |
|-------------|----------|
| `/scans/{scanId}/` | AI scan source images |
| `/reports/{reportId}/` | Generated PDF reports |
| `/satellite/{fieldId}/` | Satellite tile overlays (Phase 6) |
| `/avatars/{userId}/` | User profile images |

---

## 6. Authentication Flow

### 6.1 Current (Mock)

```
User submits login form
  → authStore.login(email, password)
  → Validates against hardcoded demo credentials
  → Sets user object + token in Zustand
  → Persists to localStorage via zustand/persist
  → Redirect to dashboard
```

### 6.2 Target (Production)

```mermaid
sequenceDiagram
    participant C as Client SPA
    participant A as Auth Service
    participant R as Redis
    participant D as PostgreSQL

    C->>A: POST /auth/login (email, password)
    A->>D: Verify credentials (bcrypt)
    A->>A: Generate access JWT (15min) + refresh token (7d)
    A->>R: Store refresh token hash
    A->>C: Set httpOnly refresh cookie + return access token
    C->>C: Store access token in memory (not localStorage)
    C->>A: API calls with Authorization: Bearer {access}
    Note over C,A: On 401 → POST /auth/refresh → new access token
```

**Security measures:**
- Access token: short-lived JWT in memory
- Refresh token: httpOnly, Secure, SameSite=Strict cookie
- Password: bcrypt cost factor 12
- Brute force: rate limit + account lockout after 5 failures
- Enterprise: SAML/OIDC via Auth0 or Keycloak (Phase 5)

---

## 7. State Management Strategy

### Client State (Zustand)

| Store | State | Persistence |
|-------|-------|-------------|
| `authStore` | user, token, isAuthenticated | localStorage |
| `themeStore` | theme ('light' \| 'dark') | localStorage |
| `appStore` | sidebarCollapsed, commandPaletteOpen, activeFarm | partial localStorage |
| `toastStore` | toast queue | none (ephemeral) |

### Server State (Future)

Recommended: **TanStack Query (React Query)**

```typescript
// Future pattern
const { data: fields } = useQuery({
  queryKey: ['fields', farmId],
  queryFn: () => fieldService.list(farmId),
  staleTime: 60_000,
});
```

Benefits: caching, background refetch, optimistic updates, WebSocket invalidation.

### Real-Time State (Future)

- WebSocket connection per authenticated session
- Channels: `farm:{farmId}`, `device:{deviceId}`, `alerts:{userId}`
- Events: `sensor.reading`, `alert.created`, `irrigation.status_changed`
- Client updates TanStack Query cache on events

---

## 8. IoT Data Pipeline (Planned)

```mermaid
flowchart LR
    S[Soil Sensors] --> GW[Edge Gateway]
    W[Weather Station] --> GW
    IC[Irrigation Controller] --> GW
    GW --> MQTT[MQTT Broker]
    MQTT --> ING[Ingestion Service]
    ING --> TS[(TimescaleDB)]
    ING --> RULE[Alert Rules Engine]
    RULE --> NOTIFY[Notification Service]
    ING --> WS[WebSocket Broadcast]
    WS --> SPA[React Dashboard]
```

**Protocols:** MQTT (primary), HTTP webhook (fallback), LoRaWAN via gateway

**Ingestion rate:** Target 10,000 messages/second at scale

---

## 9. AI/ML Architecture (Planned)

### Model Services

| Model | Input | Output |
|-------|-------|--------|
| Disease Detection | Crop image (RGB) | Class, confidence, bounding box |
| Yield Prediction | Soil + weather + history features | kg/hectare estimate + range |
| Irrigation Optimizer | Moisture + forecast + crop stage | Recommended schedule |
| Farm Health Scorer | Aggregated field metrics | 0–100 score + factors |

### Inference Pipeline

```
Client uploads image / triggers scan
  → API Gateway → AI Service
  → Job queued (Redis/BullMQ)
  → GPU worker runs inference
  → Results stored in PostgreSQL + S3
  → WebSocket notification to client
  → Dashboard updates AI insights
```

**Model versioning:** MLflow or custom registry  
**Human feedback:** User confirm/reject stored for retraining  
**Privacy:** Farm images never shared cross-tenant

---

## 10. Scalability Strategy

### Horizontal Scaling

| Component | Strategy |
|-----------|----------|
| Frontend | CDN edge caching (static assets) |
| API services | Kubernetes HPA based on CPU/request rate |
| IoT ingestion | Partitioned MQTT topics + consumer groups |
| AI inference | GPU node pool with queue-based autoscaling |
| Database | Read replicas + connection pooling (PgBouncer) |
| Cache | Redis Cluster |

### Multi-Tenancy

- **Model:** Shared database, tenant_id column on all tables
- **Isolation:** Row-level security (PostgreSQL RLS) in PostgreSQL
- **Enterprise option:** Dedicated database per organization (Phase 5)

### Geographic Distribution

- **Phase 1–3:** Single region (EU-West or US-East)
- **Phase 4+:** Multi-region with data residency options (EU, MENA)
- **CDN:** CloudFront / Cloudflare for global static asset delivery

---

## 11. Security Architecture

### Defense in Depth

| Layer | Controls |
|-------|----------|
| **Network** | VPC, security groups, WAF |
| **Transport** | TLS 1.3 everywhere |
| **Application** | Input validation, OWASP top 10 mitigations |
| **Authentication** | JWT + refresh rotation, MFA (Phase 5) |
| **Authorization** | RBAC middleware on every endpoint |
| **Data** | Encryption at rest (AES-256), field-level encryption for PII |
| **Audit** | Immutable audit log for sensitive operations |
| **Secrets** | AWS Secrets Manager / HashiCorp Vault |
| **CI/CD** | SAST, dependency scanning, no secrets in repo |

### Farm Data Sovereignty

- Farmers own their data
- Export API for full data portability
- Anonymized aggregates only for model training (opt-in)
- GDPR + local agricultural data regulations compliance

---

## 12. Deployment Architecture

### Current (Frontend)

```
Developer → git push → CI (GitHub Actions)
  → npm run build
  → Deploy static assets → Vercel / Netlify / S3+CloudFront
  → Environment variables for API URL (when backend exists)
```

### Target (Full Stack)

```mermaid
graph TB
    subgraph CI["CI/CD - GitHub Actions"]
        LINT[Lint + TypeCheck]
        TEST[Unit + E2E Tests]
        BUILD[Docker Build]
        DEPLOY[Deploy]
    end

    subgraph Prod["Production"]
        CDN[CloudFront CDN]
        FE[S3 / Vercel - Frontend]
        LB[Load Balancer]
        K8S[Kubernetes Cluster]
        RDS[(RDS PostgreSQL)]
        ELASTIC[(ElastiCache Redis)]
        S3B[(S3 Storage)]
    end

    CI --> CDN
    CDN --> FE
    CI --> LB
    LB --> K8S
    K8S --> RDS
    K8S --> ELASTIC
    K8S --> S3B
```

### Environments

| Environment | Purpose | URL pattern |
|-------------|---------|-------------|
| Development | Local dev | `localhost:5173` |
| Staging | QA + demo | `staging.agreon.ai` |
| Production | Live users | `app.agreon.ai` |

### Infrastructure as Code

- Terraform for AWS/GCP resources
- Helm charts for Kubernetes deployments
- Environment-specific variable files (never committed)

---

## 13. Monitoring & Observability (Planned)

| Tool | Purpose |
|------|---------|
| Sentry | Frontend + backend error tracking |
| Datadog / Grafana | Metrics, dashboards, alerting |
| OpenTelemetry | Distributed tracing |
| PagerDuty | On-call incident response |
| Log aggregation | CloudWatch / Loki |

**Key alerts:**
- API error rate > 1%
- p95 latency > 500ms
- IoT ingestion lag > 60s
- Database connection pool exhaustion
- AI inference queue depth > 100

---

## 14. Migration Path: Mock → Production

### Phase A: API Contract

1. Define OpenAPI spec matching mock service interfaces
2. Generate TypeScript client types
3. Create `src/services/api/` mirroring `src/services/mock/`

### Phase B: Dual Mode

```typescript
// src/services/fields.ts
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';
export const fieldService = USE_MOCK ? mockFieldService : apiFieldService;
```

### Phase C: Gradual Cutover

- Auth first (real login)
- Fields CRUD
- Dashboard aggregation endpoint
- IoT telemetry WebSocket
- AI inference pipeline

### Phase D: Mock Deprecation

- Remove mock services when all features API-backed
- Keep seed data scripts for staging environment

---

## 15. Technology Decision Log

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Frontend framework | React 19 | Ecosystem, hiring, component model |
| Build tool | Vite 8 | Speed, ESM-native |
| Styling | Tailwind v4 + CSS | Rapid iteration + semantic overrides |
| State | Zustand | Lightweight, persist middleware, no boilerplate |
| Maps | Leaflet | Open source, polygon support, no API key for OSM |
| Charts | Recharts | React-native, composable |
| Backend (planned) | NestJS | TypeScript end-to-end, modular |
| Database (planned) | PostgreSQL + PostGIS | Relational + geospatial in one |
| Time-series (planned) | TimescaleDB | PostgreSQL extension, SQL familiarity |
| ML (planned) | Python FastAPI | ML ecosystem, GPU serving |

---

## 16. Related Documents

| Document | Focus |
|----------|-------|
| `AI_CONTEXT.md` | Coding standards for AI agents |
| `DESIGN_SYSTEM.md` | UI component specifications |
| `PRODUCT_REQUIREMENTS.md` | Feature requirements |
| `ROADMAP.md` | Delivery phases |

---

*AGREON Architecture — v1.0 — May 2026*
