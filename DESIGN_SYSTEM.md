# AGREON Design System

> **Complete visual and interaction standards for the AGREON platform.**

---

## 1. Branding

### Logo Philosophy

The AGREON mark combines a **leaf symbol** inside a rounded geometric container, representing the fusion of nature and technology. The logo should:

- Read clearly at 32px (favicon) and 128px (marketing)
- Work on light and dark backgrounds
- Use emerald gradient (`#34D399` → `#059669`) for primary brand moments
- Never be stretched, rotated arbitrarily, or placed on busy imagery without contrast backing

**Usage contexts:**
- Sidebar workspace header
- Application header (compact)
- Auth pages (hero + card)
- Marketing and investor materials

### Brand Personality

| Trait | Expression |
|-------|--------------|
| Premium | Glass surfaces, refined spacing, no clutter |
| Intelligent | AI badges, live indicators, confidence scores |
| Calm | Muted neutrals, emerald accents (not neon) |
| Professional | No cartoon crops, no clip-art tractors |
| Modern | Rounded corners, subtle motion, command palette |

### Design Principles

1. **Hierarchy before decoration** — Content structure leads; ornament supports.
2. **Emerald is intentional** — Green indicates growth, health, and primary actions — not every element.
3. **Glass with purpose** — Backdrop blur on shell surfaces; solid backgrounds for dense data tables.
4. **Motion communicates state** — Pulses for live data; transitions for navigation — never gratuitous animation.
5. **Dark mode is equal** — Not an inversion; a designed experience with layered surfaces and soft glows.

---

## 2. Colors

### Primary Palette (Emerald)

| Token | Hex | Usage |
|-------|-----|-------|
| `agreon-50` | `#ECFDF5` | Subtle backgrounds, success tints |
| `agreon-100` | `#D1FAE5` | Active nav backgrounds |
| `agreon-200` | `#A7F3D0` | Hover tints |
| `agreon-300` | `#6EE7B7` | Dark mode accents |
| `agreon-400` | `#34D399` | Icons, gradients |
| `agreon-500` | `#10B981` | **Primary brand color** |
| `agreon-600` | `#059669` | Primary buttons, links |
| `agreon-700` | `#047857` | Pressed states |
| `agreon-800` | `#065F46` | Deep accents |
| `agreon-900` | `#064E3B` | Dark backgrounds |
| `agreon-950` | `#022C22` | Deepest forest |

### Secondary Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Teal | `#06B6D4` / `#0891B2` | Irrigation, water metrics |
| Amber | `#F59E0B` | Weather, warnings |
| Violet | `#8B5CF6` | Analytics, predictions |
| Blue | `#3B82F6` | Devices, robots |
| Slate | `#64748B` | Muted text, borders |

### Semantic Colors

| Semantic | Light | Dark | Usage |
|----------|-------|------|-------|
| Success | `#059669` | `#34D399` | Healthy fields, confirmations |
| Warning | `#CA8A04` | `#FBBF24` | Field warnings, caution |
| Critical | `#DC2626` | `#F87171` | Disease alerts, errors |
| Info | `#2563EB` | `#60A5FA` | Informational notices |

### Light Mode Palette

```css
--bg-primary: #F9FAFB;
--bg-surface: #FFFFFF;
--bg-card: rgba(255, 255, 255, 0.85);
--text-primary: #0F172A;
--text-secondary: #334155;
--text-muted: #64748B;
--border-default: rgba(15, 23, 42, 0.08);
--glass-bg: rgba(255, 255, 255, 0.75);
--glass-blur: 24px;
```

### Dark Mode Palette

```css
--bg-primary: #020617;
--bg-surface: #0F172A;
--bg-card: rgba(15, 23, 42, 0.65);
--text-primary: #F8FAFC;
--text-secondary: #CBD5E1;
--text-muted: #94A3B8;
--border-default: rgba(248, 250, 252, 0.08);
--glass-bg: rgba(15, 23, 42, 0.6);
```

**Shell-specific (command center):**
```css
--shell-bg: #F4F6F8;           /* light */
--shell-emerald-glow: rgba(16, 185, 129, 0.35);
--shell-bg: #0A0F0D;           /* dark */
```

---

## 3. Typography

### Font Families

| Role | Family | Fallback |
|------|--------|----------|
| Display | Plus Jakarta Sans | system-ui, sans-serif |
| Body | Inter | system-ui, sans-serif |

### Heading Scale

| Level | Size | Weight | Letter-spacing | Usage |
|-------|------|--------|----------------|-------|
| H1 | 2.25rem (36px) | 800 | -0.03em | Dashboard hero |
| H2 | 1.125rem (18px) | 800 | -0.02em | Section titles |
| H3 | 1rem (16px) | 700 | -0.01em | Panel titles |
| H4 | 0.875rem (14px) | 700 | 0 | Card titles |

### Body Scale

| Level | Size | Weight | Usage |
|-------|------|--------|-------|
| Body LG | 15px | 500 | Auth inputs, emphasis |
| Body | 14px | 400–500 | Default content |
| Body SM | 13px | 400–500 | Descriptions |
| Caption | 11–12px | 600 | Labels, badges, metadata |
| Overline | 10–11px | 700 | Uppercase section labels (0.06–0.08em tracking) |

### Dashboard Typography Rules

- Hero greeting uses display font with gradient accent on user name
- Section titles: 18px / 800 weight
- Metric values: 1.75–2.5rem / 800 weight with tight tracking
- Metric labels: 11px uppercase with letter-spacing
- AI insight titles: 14px / 700

---

## 4. Spacing System

### Base Unit

**4px grid** — all spacing should be multiples of 4.

| Token | Value | Usage |
|-------|-------|-------|
| `xs` | 4px | Tight gaps |
| `sm` | 8px | Icon gaps, chip padding |
| `md` | 16px | Default padding |
| `lg` | 24px | Section padding |
| `xl` | 32px | Page margins |
| `2xl` | 48px | Hero spacing |

### Layout Rules

- **Max content width:** 1440px (command center), 1680px (legacy pages)
- **Section gap:** 28px vertical between dashboard sections
- **Card padding:** 20–24px
- **Sidebar width:** 280px expanded / 72px collapsed
- **Header height:** 64px (floating shell header with 12px margin)

### Grid System

| Breakpoint | Columns | Gutter |
|------------|---------|--------|
| Mobile (<640px) | 1 | 16px |
| Tablet (640–1023px) | 2 | 20px |
| Desktop (1024–1279px) | 12 | 24px |
| Wide (≥1280px) | 12 | 32px |

Dashboard metrics: 1 → 2 → 5 columns responsive.

---

## 5. Components

### Buttons

**Variants:** `primary` | `outline` | `ghost` | `danger`

| Property | Value |
|----------|-------|
| Min height | 40px (md), 36px (sm), 44px (lg) |
| Border radius | 10–12px (`--radius-button`) |
| Primary | Emerald gradient, white text |
| Focus | 2px ring `agreon-500/40` |
| Disabled | 50% opacity, no pointer |

**Special:** `btn-glow` for primary CTAs; `fv-btn-ai` / AI action buttons with emerald glow.

### Inputs

**Variants:** `default` | `auth`

| Property | Auth variant |
|----------|--------------|
| Height | 48px |
| Font size | 15px |
| Border | 1px `#CBD5E1` |
| Focus | Emerald ring 3px |
| Icons | Left-aligned, 18px |

Selects match input height and styling.

### Cards

| Type | Style |
|------|-------|
| Glass card | `backdrop-blur`, semi-transparent bg, subtle border |
| Command panel | 20px radius, 24px padding |
| KPI metric | Hover lift -2px, emerald border on hover |
| Stat card | Gradient tint optional for emphasis |

### Modals

- Backdrop: `rgba(0,0,0,0.5)` + blur 4px
- Panel: max-height 90vh, flex column
- Header + body + footer structure
- Escape to close; body scroll lock
- ARIA: `role="dialog"`, `aria-modal="true"`

### Tables

- Header: 11px uppercase, muted color
- Row height: 44px minimum
- Hover: subtle background shift
- Status badges: pill shape, semantic colors
- Horizontal scroll on mobile with sticky first column (when applicable)

### Charts

- Library: **Recharts**
- Theme via `useChartTheme()` hook (light/dark aware)
- Grid: dashed, low contrast
- Primary series: `#10B981`
- Secondary: teal, amber, violet for multi-series
- Tooltips: 12px radius, glass background
- Always use `ResponsiveContainer`

### Sidebar (Shell)

- Glass surface, 280px / 72px collapsed
- Grouped accordion navigation
- Active: left emerald indicator + glow background
- Farm switcher with health score
- Global AI Scan CTA
- Collapsed: icon-only + tooltips

### Header (Shell)

- Floating glass bar, sticky
- Left: logo, platform name, status badge ("AI Engine Active")
- Center: command search trigger (⌘K)
- Right: notifications, AI assistant, messages, settings, user menu

### Navigation

- Primary: sidebar groups (Dashboard, Smart Farming, AI, Operations, Reports, Settings)
- Mobile: bottom nav (Dashboard, Fields, Irrigation, Account)
- Command palette: Raycast-style global search

### Forms

- Label above field, 13px semibold
- Error messages below field, red 12px
- Section titles for multi-step forms (field create/edit)
- Actions aligned right: Cancel (ghost) + Save (primary)

### Alerts

Types: `critical` | `warning` | `info` | `success`

- Icon + title + message + timestamp
- Unread indicator dot
- Mark-as-read support

### Notifications

- Dropdown panel from header bell
- Badge count with pulse animation
- Grouped by recency
- Link to full alert context

---

## 6. UI Principles

### Glassmorphism

```css
background: rgba(255, 255, 255, 0.72);
backdrop-filter: blur(20px) saturate(1.4);
border: 1px solid rgba(15, 23, 42, 0.08);
```

Use on: header, sidebar, hero panels, command palette.  
Avoid on: dense data tables, map overlays.

### Depth

| Level | Shadow |
|-------|--------|
| Base | `--shadow-card` |
| Hover | `--shadow-card-hover` |
| Elevated | `--shadow-elevated` |
| Glow | `--shadow-glow` (emerald, AI elements) |

### Borders

- Default: 1px `rgba(15, 23, 42, 0.08)`
- Active/focus: emerald at 25–35% opacity
- Dividers: 1px gradient or solid subtle

### Radius

| Token | Value |
|-------|-------|
| Button | 10px |
| Input | 12px |
| Card | 16–20px |
| Modal | 16px |
| Pill/Badge | 9999px |

### Motion

| Pattern | Duration | Easing |
|---------|----------|--------|
| Hover | 150–200ms | ease |
| Page enter | 350–500ms | `[0.22, 1, 0.36, 1]` |
| Accordion | 220ms | ease-out |
| Live pulse | 2–3s | infinite ease-in-out |
| Command palette | 200ms | scale + fade |

**Library:** Framer Motion for layout animations; CSS for micro-interactions.

Respect `prefers-reduced-motion`.

---

## 7. Accessibility

### Contrast

- Body text: minimum **4.5:1** against background
- Large text / UI components: minimum **3:1**
- Never rely on color alone for status — use icons + labels

### Focus States

- Visible focus ring on all interactive elements
- `:focus-visible` preferred over `:focus` globally
- Skip links for main content (planned)

### Keyboard Navigation

- ⌘K / Ctrl+K: command palette
- Escape: close modals, palettes, dropdowns
- Tab order follows visual layout
- Sidebar items reachable via keyboard

### Responsive Design

- Touch targets: minimum **44×44px** on mobile
- Mobile: hide non-essential header elements; bottom nav for primary routes
- Maps: lazy-load when scrolled into viewport
- Charts: remain readable at 320px width

---

## 8. File References

| File | Contents |
|------|----------|
| `src/index.css` | Core tokens, theme, base components |
| `src/styles/shell.css` | Header + sidebar shell |
| `src/styles/command-center.css` | Dashboard command center |
| `src/styles/maps.css` | Leaflet map integration |
| `src/styles/farmvista.css` | Legacy FarmVista tokens |
| `src/lib/chartTheme.ts` | Chart light/dark theme |
| `src/lib/animations.ts` | Framer Motion variants |

---

## 9. Do / Don't

| Do | Don't |
|----|-------|
| Use emerald for primary actions | Use green for every border and background |
| Show AI confidence scores | Show unexplained AI predictions |
| Use glass on shell surfaces | Use glass on every card |
| Provide empty states | Show broken UI when filters return zero results |
| Support dark mode equally | Ship light-only features |
| Use real agricultural terminology | Use generic "Item 1, Item 2" labels |

---

*AGREON Design System — v1.0 — May 2026*
