# AGREON — Product Requirements Document (PRD)

> **Complete product specification for the AGREON Smart Agriculture Platform.**

**Version:** 1.0  
**Status:** Active  
**Last Updated:** May 2026  
**Owner:** Product Team

---

## 1. Executive Summary

AGREON is an AI-powered Smart Agriculture Platform that gives farmers, agronomists, and agricultural organizations a unified command center for monitoring crops, managing irrigation, detecting disease, predicting yield, and tracking sustainability — all from one premium web application.

This document defines the problem AGREON solves, who it serves, what it must do, and how success is measured.

---

## 2. Problem Statement

### The Problem

Modern agriculture generates vast amounts of data — soil readings, weather forecasts, satellite imagery, sensor telemetry, crop health observations — but this data lives in disconnected systems. Farmers face:

1. **Fragmentation** — Weather apps, spreadsheets, sensor dashboards, and agronomist reports don't talk to each other
2. **Reactive operations** — Problems discovered too late (disease spread, irrigation failure, frost damage)
3. **Resource waste** — Over-irrigation, unnecessary chemical application, inefficient water use
4. **AI inaccessible** — Machine learning tools require data science expertise most farms lack
5. **Poor software UX** — Existing farm management tools feel outdated and overwhelming

### The Opportunity

A unified, AI-native platform that transforms agricultural data into daily decisions — with enterprise-grade UX comparable to Linear, Stripe, and modern AI products — can capture significant market share in the growing precision agriculture sector ($12B+ globally, growing 12%+ CAGR).

### AGREON's Solution

An **Agricultural Intelligence Center** that combines real-time monitoring, predictive AI, geographic intelligence (maps), and actionable recommendations in one calm, professional interface.

---

## 3. Target Users

### Primary Users

| Segment | Description | Needs |
|---------|-------------|-------|
| **Farm Owners / Managers** | Decision-makers responsible for farm profitability | Dashboard overview, alerts, ROI metrics |
| **Agronomists / Crop Advisors** | Technical experts monitoring crop health | Disease detection, soil analytics, recommendations |
| **Irrigation Managers** | Operators controlling water systems | Zone controls, schedules, usage tracking |
| **Field Technicians** | On-ground workers scouting and maintaining | Mobile alerts, field maps, task lists |

### Secondary Users

| Segment | Description | Needs |
|---------|-------------|-------|
| **Cooperative Administrators** | Manage multiple member farms | Multi-farm view, aggregated reporting |
| **Agribusiness Executives** | Strategic oversight | KPI dashboards, sustainability metrics |
| **IoT Integrators** | Deploy and maintain sensor networks | Device management, provisioning |

### Geographic Focus (Initial)

- **Primary:** Morocco, North Africa, MENA region
- **Secondary:** Southern Europe, Sub-Saharan Africa pilot markets
- **Languages:** English, French, Arabic (i18n supported)

---

## 4. User Personas

### Persona 1: Yassine — Farm Owner & Manager

| Attribute | Detail |
|-----------|--------|
| Age | 42 |
| Location | Meknès-Tafilalet, Morocco |
| Farm size | 120 hectares — olives, wheat, vegetables |
| Tech comfort | Moderate; uses smartphone daily, laptop for planning |
| Goals | Increase yield 15%, reduce water use 20%, catch disease early |
| Pain points | Too many apps; doesn't trust black-box AI; needs French/Arabic |
| AGREON value | Single dashboard, AI summaries in plain language, irrigation control |

**Quote:** *"I need to know what's wrong before my crops tell me — and I need it in one place."*

### Persona 2: Dr. Amira — Agronomist Consultant

| Attribute | Detail |
|-----------|--------|
| Age | 35 |
| Role | Independent crop advisor serving 8 farms |
| Tech comfort | High; uses GIS tools and lab software |
| Goals | Accurate disease identification, data-driven recommendations, client reports |
| Pain points | Manual field reports; inconsistent data from farms; no unified client view |
| AGREON value | AI disease detection, crop health radar, exportable analytics |

**Quote:** *"Show me confidence scores and evidence — then I'll trust the AI recommendation."*

### Persona 3: Karim — Irrigation Technician

| Attribute | Detail |
|-----------|--------|
| Age | 28 |
| Role | Operates drip and pivot systems across 3 zones |
| Tech comfort | Low-moderate; prefers simple mobile interfaces |
| Goals | Know which zones need water now; respond to alerts quickly |
| Pain points | Driving to fields to check valves; no mobile alert system |
| AGREON value | Zone status at a glance, quick override controls, push alerts (future mobile) |

**Quote:** *"Tell me which valve to open — don't make me dig through menus."*

### Persona 4: Fatima — Cooperative Director

| Attribute | Detail |
|-----------|--------|
| Age | 50 |
| Role | Manages 45 member farms, 2,400 hectares total |
| Tech comfort | Moderate; delegates technical tasks |
| Goals | Aggregate performance, sustainability reporting, member onboarding |
| Pain points | No cross-farm visibility; manual Excel consolidation |
| AGREON value | Multi-farm management (Phase 5), team roles, advanced reporting |

**Quote:** *"I need to see how all our members are performing — not farm by farm in spreadsheets."*

---

## 5. User Journeys

### Journey 1: Daily Morning Check (Farm Manager)

```mermaid
journey
    title Yassine's Morning Routine
    section Login
      Open AGREON: 5: User
      See farm health score: 5: User
    section Review
      Read AI summary: 4: User
      Check weather impact: 4: User
      Scan activity timeline: 3: User
    section Act
      Acknowledge irrigation alert: 4: User
      Open field map for flagged zone: 5: User
      Schedule scouting task: 4: User
```

**Steps:**
1. Login → Dashboard loads with personalized greeting
2. Hero shows health score (87%) + AI summary ("North Field moisture low")
3. Review Live Metrics (moisture, temperature, alerts)
4. Check Weather Intelligence for today's frost risk
5. Open Farm Map → filter "Needs Attention" fields
6. Trigger irrigation for Zone 3 via Irrigation Control Center
7. Mark alert as read

**Success criteria:** Complete routine in < 5 minutes

### Journey 2: Disease Investigation (Agronomist)

1. Receive critical alert: "Possible fungal infection — Block C"
2. Navigate to AI Analysis page
3. Upload field photo or review existing scan
4. AI returns classification: Powdery Mildew (87% confidence)
5. Review recommended treatment and affected area on map
6. Export report for farm owner
7. Log treatment action in activity timeline

### Journey 3: New Field Setup (Farm Manager)

1. Navigate to Fields → Add Field
2. Enter name, crop type, area, planting date
3. Draw field polygon on interactive map
4. Assign soil type and irrigation zone
5. Save → field appears on dashboard map and metrics
6. Optional: assign IoT sensors to field (Phase 4)

### Journey 4: First-Time Onboarding (New User)

1. Signup with email/password
2. Welcome screen explains command center sections
3. Create first farm profile (name, location, size)
4. Add first field OR import demo data
5. Tour highlights: AI Scan, Map, Irrigation
6. Land on populated dashboard

---

## 6. Core Features

### 6.1 Authentication & Account

| ID | Feature | Priority |
|----|---------|----------|
| F-AUTH-01 | Email/password login with session persistence | P0 |
| F-AUTH-02 | Signup and password recovery flows | P0 |
| F-AUTH-03 | Profile management (name, email, avatar, language) | P1 |
| F-AUTH-04 | Theme preference (light/dark) | P1 |
| F-AUTH-05 | Logout with session cleanup | P0 |

### 6.2 Agricultural Intelligence Dashboard

| ID | Feature | Priority |
|----|---------|----------|
| F-DASH-01 | Intelligent hero with health score | P0 |
| F-DASH-02 | Live farm metrics (5 KPIs) | P0 |
| F-DASH-03 | AI insights center with priorities | P0 |
| F-DASH-04 | Interactive farm map with filters | P0 |
| F-DASH-05 | Weather intelligence panel | P0 |
| F-DASH-06 | Crop health monitor | P1 |
| F-DASH-07 | Irrigation control center | P1 |
| F-DASH-08 | Analytics & performance charts | P1 |
| F-DASH-09 | Activity timeline | P1 |
| F-DASH-10 | Quick actions panel | P1 |

### 6.3 Field Management

- List all fields with status badges
- Create/edit field with map polygon drawing
- Field detail view with metrics and history
- Filter and search fields
- Delete field with confirmation

### 6.4 AI Analysis

- Global AI Scan modal (full-farm analysis)
- Image upload for disease detection
- Results with confidence, severity, recommendations
- Historical scan log

### 6.5 Irrigation

- Zone list with status (active, scheduled, idle)
- Manual start/stop controls
- Schedule configuration
- Water usage metrics

### 6.6 Analytics

- Yield trends over seasons
- Resource efficiency metrics
- Sustainability score tracking
- Exportable charts (future)

### 6.7 Device Management

- Device registry (sensors, weather stations, robots)
- Status monitoring (online, offline, battery)
- Last reading display
- Device-to-field assignment

### 6.8 Settings

- Profile, notifications, language, theme
- Farm configuration
- Integration settings (future)

### 6.9 App Shell

- Premium header with command search
- Grouped sidebar navigation
- Command palette (⌘K)
- Mobile bottom navigation
- Toast notification system

---

## 7. Functional Requirements

### FR-AUTH

| ID | Requirement |
|----|-------------|
| FR-AUTH-01 | System shall authenticate users via email and password |
| FR-AUTH-02 | System shall persist session across browser refresh |
| FR-AUTH-03 | System shall redirect unauthenticated users to login |
| FR-AUTH-04 | System shall support password reset via email (when backend live) |
| FR-AUTH-05 | System shall support EN, FR, AR locales |

### FR-DASH

| ID | Requirement |
|----|-------------|
| FR-DASH-01 | Dashboard shall display farm health score 0–100 |
| FR-DASH-02 | Dashboard shall show minimum 5 live metrics with trend indicators |
| FR-DASH-03 | AI insights shall be sortable by priority (critical, warning, info) |
| FR-DASH-04 | Farm map shall render all fields as interactive polygons |
| FR-DASH-05 | Map filters shall include: All, Healthy, Warning, Critical, Irrigating |
| FR-DASH-06 | Weather panel shall show 7-day forecast |
| FR-DASH-07 | Activity timeline shall show events with timestamps |

### FR-FIELD

| ID | Requirement |
|----|-------------|
| FR-FIELD-01 | Users shall create fields with name, crop, area, polygon |
| FR-FIELD-02 | Users shall edit existing field properties |
| FR-FIELD-03 | Users shall delete fields with confirmation modal |
| FR-FIELD-04 | Field list shall support search and status filter |

### FR-IRR

| ID | Requirement |
|----|-------------|
| FR-IRR-01 | Users shall view all irrigation zones and current status |
| FR-IRR-02 | Users shall manually start/stop irrigation per zone |
| FR-IRR-03 | System shall display water usage per zone (when data available) |

### FR-AI

| ID | Requirement |
|----|-------------|
| FR-AI-01 | Global AI Scan shall analyze all fields and return severity summary |
| FR-AI-02 | Disease detection shall return classification + confidence % |
| FR-AI-03 | AI recommendations shall include actionable next steps |

### FR-DEVICE

| ID | Requirement |
|----|-------------|
| FR-DEV-01 | Device list shall show type, status, battery, last seen |
| FR-DEV-02 | Offline devices shall trigger visual alert indicator |

---

## 8. Non-Functional Requirements

### Performance

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-PERF-01 | Initial page load (LCP) | < 2.5s on 4G |
| NFR-PERF-02 | Dashboard interactive | < 3s after login |
| NFR-PERF-03 | Map render after scroll | < 1s |
| NFR-PERF-04 | API response (future) | p95 < 200ms |
| NFR-PERF-05 | Concurrent users (future) | 10,000+ |

### Reliability

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-REL-01 | Platform uptime | 99.9% |
| NFR-REL-02 | Data durability | 99.999% |
| NFR-REL-03 | Graceful degradation | Mock/offline mode for demo |

### Usability

| ID | Requirement |
|----|-------------|
| NFR-UX-01 | New user completes onboarding in < 10 minutes |
| NFR-UX-02 | Dashboard health understandable in < 5 seconds |
| NFR-UX-03 | All primary flows completable on mobile (375px) |
| NFR-UX-04 | WCAG 2.1 AA compliance target |

### Compatibility

| ID | Requirement |
|----|-------------|
| NFR-COMPAT-01 | Chrome, Firefox, Safari, Edge (last 2 versions) |
| NFR-COMPAT-02 | iOS Safari, Android Chrome |
| NFR-COMPAT-03 | Minimum viewport 320px width |

### Maintainability

| ID | Requirement |
|----|-------------|
| NFR-MAINT-01 | TypeScript strict mode, zero build errors |
| NFR-MAINT-02 | Component documentation via AI_CONTEXT.md |
| NFR-MAINT-03 | Mock services swappable for API without UI changes |

---

## 9. Security Requirements

| ID | Requirement |
|----|-------------|
| SEC-01 | All production traffic over HTTPS |
| SEC-02 | Passwords hashed with bcrypt/argon2 (backend) |
| SEC-03 | JWT access tokens with short expiry + refresh tokens |
| SEC-04 | RBAC for team roles (Phase 5) |
| SEC-05 | Input validation on all forms |
| SEC-06 | CSRF protection on state-changing API calls |
| SEC-07 | Rate limiting on auth endpoints |
| SEC-08 | Audit log for sensitive operations (Phase 5) |
| SEC-09 | GDPR-compliant data export and deletion |
| SEC-10 | Farm data ownership clearly defined in terms of service |
| SEC-11 | No secrets in client-side code or repository |
| SEC-12 | Content Security Policy in production |

---

## 10. Scalability Requirements

| ID | Requirement |
|----|-------------|
| SCALE-01 | Horizontal scaling of API services |
| SCALE-02 | Time-series database for sensor data (millions of points/day) |
| SCALE-03 | CDN for static assets globally |
| SCALE-04 | Multi-tenant architecture with tenant isolation |
| SCALE-05 | Async job queue for AI inference and report generation |
| SCALE-06 | Database read replicas for analytics queries |
| SCALE-07 | WebSocket scaling for real-time updates |
| SCALE-08 | Object storage for images and drone/satellite data |

---

## 11. Success Metrics

### North Star Metric

**Acres under active intelligent management** — hectares where farmers act on AGREON insights weekly.

### Product Metrics

| Metric | Target (Year 1) |
|--------|-----------------|
| Monthly Active Farms | 500 |
| Daily Active Users / MAU | > 40% |
| AI recommendation action rate | > 35% |
| Time to first insight post-login | < 30 seconds |
| Field polygon creation completion rate | > 80% |
| NPS | > 45 |

### Business Metrics

| Metric | Target (Year 1) |
|--------|-----------------|
| MRR | $25K |
| Customer churn (monthly) | < 5% |
| Pilot-to-paid conversion | > 60% |
| Enterprise pipeline | 10 qualified leads |

### Impact Metrics

| Metric | Target |
|--------|--------|
| Average water savings | 15% vs baseline |
| Disease detection lead time | 3+ days earlier than manual |
| Yield improvement | 8% vs regional average |

---

## 12. KPIs by Module

| Module | KPI | Measurement |
|--------|-----|-------------|
| Dashboard | Daily opens per farm | Analytics event |
| AI Analysis | Scans per week | Scan count |
| Irrigation | Manual overrides vs AI-scheduled | Action log ratio |
| Map | Filter usage rate | Interaction events |
| Devices | Device uptime % | Last-seen telemetry |
| Alerts | Mean time to acknowledge | Timestamp delta |
| Onboarding | Activation rate (field created in 7 days) | Funnel |

---

## 13. Out of Scope (v1.0)

- Native mobile apps (responsive web only)
- Offline-first PWA with sync
- Payment/billing integration
- Drone mission planning
- Satellite imagery pipeline
- SSO / SAML enterprise auth
- Multi-farm organization management
- Public API for third parties

These items are planned in `ROADMAP.md` phases 4–6.

---

## 14. Dependencies & Assumptions

### Dependencies

- Weather API provider (OpenWeatherMap or equivalent)
- Map tile provider (OpenStreetMap / Mapbox)
- Cloud hosting (Vercel + AWS/GCP)
- ML inference infrastructure (Phase 3)

### Assumptions

- Target users have internet access at farm office/home
- Initial deployment uses mock data until backend MVP ships
- Demo account sufficient for investor and pilot demonstrations
- French and Arabic translations maintained alongside English

---

## 15. Document References

| Document | Relationship |
|----------|--------------|
| `PROJECT_VISION.md` | Strategic direction |
| `DESIGN_SYSTEM.md` | UX/UI specifications |
| `ROADMAP.md` | Delivery timeline |
| `ARCHITECTURE.md` | Technical implementation |
| `AI_CONTEXT.md` | AI agent instructions |

---

*AGREON PRD — v1.0 — May 2026*
