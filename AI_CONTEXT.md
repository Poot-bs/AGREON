# AGREON — AI Context Document

> **Instant context for Cursor, Claude, Copilot, and all AI coding agents working on AGREON.**

---

## Project Summary

**AGREON** is a premium AI-powered Smart Agriculture Platform — a React/TypeScript SPA that serves as an Agricultural Intelligence Command Center. It combines crop monitoring, soil intelligence, weather, irrigation control, IoT devices, AI analysis, analytics, and sustainability tracking in one enterprise-grade dashboard.

**Aesthetic target:** Linear + Stripe + Vercel + modern AI products — not generic admin templates.

**Current maturity:** Phase 1 (Foundation) — frontend complete with mock data services; backend planned.

**Demo credentials:** `yassine@agreon.ai` / `demo123`

---

## Technical Stack

### Current Stack

| Layer | Technology |
|-------|------------|
| Framework | React 19 |
| Build | Vite 8 |
| Language | TypeScript 5.9 |
| Styling | Tailwind CSS v4 + custom CSS modules |
| Routing | React Router DOM v7 |
| State | Zustand (with persist middleware) |
| Animation | Framer Motion |
| Charts | Recharts |
| Maps | Leaflet + react-leaflet |
| i18n | i18next + react-i18next |
| Icons | Lucide React |

### Expandable Architecture (Planned)

| Layer | Planned Technology |
|-------|-------------------|
| Backend | Node.js (NestJS) or Go |
| Database | PostgreSQL + PostGIS |
| Time-series | TimescaleDB or InfluxDB |
| Cache | Redis |
| Real-time | WebSockets / MQTT |
| ML | Python microservices (FastAPI) |
| Storage | S3-compatible object storage |
| Auth | JWT + refresh tokens; SSO (SAML/OIDC) for enterprise |
| Deployment | Vercel (frontend) + AWS/GCP (backend) |

---

## Folder Structure

```
AGREON/
├── public/                    # Static assets, favicon
├── src/
│   ├── components/
│   │   ├── auth/              # AuthGuard, ProtectedRoute
│   │   ├── dashboard/
│   │   │   ├── command/       # Command center sections (10 components)
│   │   │   └── ...            # Legacy dashboard widgets
│   │   ├── fields/            # Field cards, forms
│   │   ├── layout/
│   │   │   ├── shell/         # ShellHeader, ShellSidebar, CommandPalette, navConfig
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── Sidebar.tsx    # Re-exports shell
│   │   │   └── TopBar.tsx     # Re-exports shell
│   │   ├── maps/              # FieldMap, map utilities
│   │   └── ui/                # Button, Input, Card, Modal, Badge, etc.
│   ├── hooks/                 # useTheme, useMediaQuery, useChartTheme
│   ├── i18n/                  # Locale JSON (en, fr, ar)
│   ├── lib/                   # animations, chartTheme, mapUtils, utils
│   ├── pages/                 # Route-level page components
│   ├── routes/                # index.tsx — route definitions
│   ├── services/
│   │   └── mock/              # Mock data (fields, weather, devices, intelligence)
│   ├── store/                 # authStore, appStore, themeStore, toastStore
│   ├── styles/                # shell.css, command-center.css, maps.css, farmvista.css
│   ├── types/                 # Shared TypeScript interfaces
│   ├── App.tsx
│   ├── main.tsx               # Entry + CSS import order
│   └── index.css              # Tailwind + design tokens
├── PROJECT_VISION.md
├── DESIGN_SYSTEM.md
├── ROADMAP.md
├── AI_CONTEXT.md              # This file
├── PRODUCT_REQUIREMENTS.md
├── ARCHITECTURE.md
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## Design Guidelines

Refer to `DESIGN_SYSTEM.md` for full specifications. Key rules:

- **Primary color:** Emerald (`agreon-500` `#10B981`, `agreon-600` `#059669`)
- **Fonts:** Plus Jakarta Sans (display), Inter (body)
- **Surfaces:** Glassmorphism on shell (header, sidebar); solid cards for data density
- **Radius:** Buttons 10px, inputs 12px, cards 16–20px
- **Dark mode:** First-class; use CSS variables and `dark:` Tailwind variants
- **Never:** Cartoonish graphics, neon overload, generic admin template aesthetics

---

## Coding Standards

### TypeScript

- Strict mode enabled
- Explicit types for props, store state, and API responses
- Prefer `interface` for object shapes; `type` for unions/intersections
- Avoid `any`; use `unknown` + narrowing when necessary
- Export types from `src/types/index.ts` when shared

### React

- Functional components only
- Named exports for components (default export for pages acceptable)
- Custom hooks for reusable logic (`useChartTheme`, `useMediaQuery`)
- Colocate component-specific styles in CSS files or Tailwind classes
- Lazy-load heavy routes when bundle size becomes an issue

### Imports

Order: React → third-party → `@/` aliases → relative → types

```typescript
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';
import type { Field } from '@/types';
```

### State Management

- **Zustand** for global state (auth, theme, app UI, toasts)
- Local `useState` for component-specific UI state
- No Redux unless explicitly decided in architecture review
- Persist auth token and theme preference via `zustand/middleware/persist`

### Styling

- Tailwind utility classes for layout and spacing
- Semantic CSS classes for complex components (`.shell-header`, `.command-hero`, `.auth-field__input`)
- CSS variables in `index.css` for theme tokens
- Import order in `main.tsx`: `index.css` → `farmvista.css` → `shell.css` → `command-center.css` → `maps.css`

---

## Component Standards

### UI Primitives (`src/components/ui/`)

| Component | Notes |
|-----------|-------|
| `Button` | Variants: primary, outline, ghost, danger; sizes sm/md/lg |
| `Input` | Variants: default, auth (48px height for login) |
| `Card` | Glass or solid; optional header/footer |
| `Modal` | Backdrop blur, escape close, scroll lock |
| `Badge` | Semantic colors for status |
| `Select` | Matches input styling |
| `Spinner` | Loading states |

### Page Components (`src/pages/`)

- One file per route
- Use `DashboardLayout` wrapper for authenticated pages
- Fetch data via services (mock today, API tomorrow)
- Handle loading, empty, and error states

### Layout Shell

- `DashboardLayout` wraps sidebar + header + main + command palette + bottom nav
- Classes: `app-shell--agreon app-shell--farmvista`
- Sidebar collapse state in `appStore`

---

## Naming Conventions

| Entity | Convention | Example |
|--------|------------|---------|
| Components | PascalCase | `FarmMapSection.tsx` |
| Hooks | camelCase with `use` prefix | `useChartTheme.ts` |
| Stores | camelCase + `Store` suffix | `authStore.ts` |
| CSS files | kebab-case | `command-center.css` |
| CSS classes | BEM-like semantic | `.shell-header__search`, `.auth-field__input` |
| Types/Interfaces | PascalCase | `Field`, `AIInsight` |
| Constants | SCREAMING_SNAKE or camelCase | `navConfig.ts` exports |
| Routes | kebab-case paths | `/ai-analysis`, `/fields/new` |

---

## Dashboard Requirements

The dashboard (`DashboardPage.tsx`) orchestrates **10 command center sections**:

1. `CommandHero` — greeting, health score, AI summary
2. `LiveMetrics` — 5 KPI cards with trends
3. `AIInsightsCenter` — prioritized recommendations
4. `FarmMapSection` — interactive Leaflet map with filters
5. `WeatherIntelligence` — forecast + AI impact
6. `CropHealthMonitor` — radar chart, growth metrics
7. `IrrigationControlCenter` — zone status and controls
8. `AnalyticsPerformance` — yield, efficiency, sustainability charts
9. `ActivityTimeline` — live feed
10. `QuickActions` — shortcut buttons

**Rules:**
- Sections use `.command-section` spacing (28px gap)
- Each section has title + optional subtitle + action link
- All sections support dark mode
- Map lazy-loads via IntersectionObserver
- Data from `src/services/mock/mockIntelligence.ts` and related mocks

---

## Header Requirements

Component: `ShellHeader.tsx`

- Floating glass bar, sticky, 64px height
- Logo + "AGREON" + "Smart Agriculture Platform" + live status badge
- Center: command search trigger (opens CommandPalette)
- Right: notifications dropdown, AI assistant button, messages, settings, user menu
- Keyboard: ⌘K / Ctrl+K opens command palette
- Mobile: hide secondary items; keep logo + menu trigger

---

## Sidebar Requirements

Component: `ShellSidebar.tsx`

- Width: 280px expanded / 72px collapsed
- Workspace header with logo + collapse toggle
- Farm switcher with health score indicator
- Grouped accordion navigation (`navConfig.ts` groups)
- Global "AI Scan" CTA button
- Active item: left emerald indicator + background glow
- Collapsed mode: icons only with tooltips
- Settings link at bottom

Navigation groups:
- Dashboard
- Smart Farming (Fields, Irrigation)
- AI Intelligence (AI Analysis)
- Operations (Devices)
- Reports (Analytics)
- Settings

---

## Login Page Requirements

Component: `LoginPage.tsx`

- Split layout: hero panel (left) + auth card (right)
- Hero: gradient background, feature highlights, stats
- Auth card: logo, title, email/password with `Input variant="auth"`
- Password visibility toggle
- Demo credentials hint
- Link to signup and forgot password
- Full dark mode support via `.auth-field__*` CSS classes
- Form validation before submit

---

## Animation Rules

Defined in `src/lib/animations.ts`:

| Variant | Usage |
|---------|-------|
| `fadeInUp` | Page/section entrance |
| `staggerContainer` / `staggerItem` | List animations |
| `scaleIn` | Modals, cards |
| `slideInRight` | Sidebar panels |

- Duration: 350–500ms for page transitions; 150–200ms for hovers
- Easing: `[0.22, 1, 0.36, 1]` for premium feel
- Respect `prefers-reduced-motion`
- Live indicators: CSS pulse animation (2–3s)

---

## Dark Mode Rules

- Toggle via `themeStore` (persisted)
- Apply `dark` class on `<html>` element
- All new components MUST include dark mode styles
- Use CSS variables where possible instead of duplicating hex values
- Charts: use `useChartTheme()` for Recharts colors
- Maps: dark-friendly tile layer or filtered overlay (future)
- Test both modes before shipping

---

## UX Rules

1. **5-second rule:** Dashboard health understandable within 5 seconds
2. **Empty states:** Always show helpful message + action when no data
3. **Loading states:** Skeleton or spinner — never blank panels
4. **Error states:** Toast notification + inline message where applicable
5. **Confirm destructive actions:** Modal confirmation for delete/override
6. **Toast feedback:** Success/error on form submit and critical actions
7. **Mobile first for essentials:** Bottom nav, collapsible sections
8. **Agricultural language:** Use field, crop, zone, hectare — not generic terms

---

## Performance Rules

- Lazy-load map when scrolled into view
- Use `React.memo` for expensive list items when profiling shows benefit
- Code-split routes when bundle exceeds 500KB per chunk
- Images: WebP, lazy loading, appropriate sizes
- Avoid unnecessary re-renders in chart components
- Leaflet: call `invalidateSize()` after mount and layout changes
- Mock data: keep services async to simulate API latency patterns

---

## Security Rules

- Never commit secrets, API keys, or `.env` files
- Auth token in localStorage via Zustand persist (migrate to httpOnly cookies when backend ships)
- Protected routes via `AuthGuard` / `ProtectedRoute`
- Sanitize user input in forms
- CSP headers in production deployment
- HTTPS only in production
- Role-based access control when backend implements teams

---

## Responsive Design Rules

| Breakpoint | Behavior |
|------------|----------|
| <640px | Single column, bottom nav, collapsed header |
| 640–1023px | 2-column grids, sidebar overlay |
| 1024–1279px | Sidebar visible, 12-column grid |
| ≥1280px | Full command center layout |

- Touch targets: minimum 44×44px
- Map height: 420px on dashboard (`.map-frame--dashboard`)
- Tables: horizontal scroll on mobile

---

## Future Development Guidelines

1. **API-first:** Define TypeScript interfaces matching future REST/GraphQL schemas
2. **Service layer:** Keep mock data in `services/mock/`; swap for `services/api/` without changing components
3. **Feature flags:** Use `appStore` or env vars for gradual rollouts
4. **Testing:** Add Vitest + React Testing Library for critical paths
5. **E2E:** Playwright for auth flow and dashboard smoke tests
6. **Documentation:** Update this file when stack or conventions change

---

## WHEN GENERATING CODE

Every AI-generated component, page, hook, or style **must**:

### Design Compliance
- Match the **AGREON design system** (`DESIGN_SYSTEM.md`)
- Use emerald primary palette (`agreon-500`, `agreon-600`)
- Apply Plus Jakarta Sans for headings, Inter for body
- Use glass surfaces on shell elements; solid cards for data-heavy UI

### Quality & Feel
- Feel **premium** — spacing, typography, and polish matter
- Feel **futuristic** — subtle glows, live indicators, AI badges — not sci-fi clutter
- Never look like a generic Bootstrap/Material admin template

### Technical Requirements
- Support **dark mode** with equal quality to light mode
- Support **responsive design** (mobile, tablet, desktop)
- Follow **accessibility standards** (contrast, focus states, keyboard nav, ARIA)
- Use **reusable architecture** — extend existing UI primitives and patterns
- Follow **React 19 + TypeScript best practices** (typed props, hooks, no class components)

### Integration Rules
- Place files in correct folder per structure above
- Use existing stores (`authStore`, `appStore`, `themeStore`, `toastStore`)
- Import CSS in correct order; add new CSS files to `main.tsx` if global
- Use mock services until API layer exists
- Match naming conventions and existing code style

### Before Completing
- Verify build passes: `npm run build`
- Check component in both light and dark mode
- Ensure no TypeScript errors
- Provide empty/loading states where data is async

---

## Quick Reference — Key Files

| Purpose | File |
|---------|------|
| Routes | `src/routes/index.tsx` |
| Layout | `src/components/layout/DashboardLayout.tsx` |
| Dashboard | `src/pages/DashboardPage.tsx` |
| Nav config | `src/components/layout/shell/navConfig.ts` |
| Design tokens | `src/index.css` |
| Types | `src/types/index.ts` |
| Auth | `src/store/authStore.ts`, `src/pages/LoginPage.tsx` |
| Mock AI data | `src/services/mock/mockIntelligence.ts` |

---

*AGREON AI Context — v1.0 — May 2026*
