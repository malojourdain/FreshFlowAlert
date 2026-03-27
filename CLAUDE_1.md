# FreshFlowAlert — Claude Code Instructions

## Project Overview

**FreshFlowAlert** is the customer-facing companion app to the **FreshFlow Optimizer** SaaS platform.

### What FreshFlow Optimizer does (the SaaS B2B product)
An AI pricing optimization engine for supermarkets and grocery retailers that:
- Ingests historical sales, real-time POS data, and stock levels
- Predicts remaining demand for fresh products approaching their best-before date
- Schedules dynamic price markdown curves to maximize revenue while minimizing waste
- Outputs: optimal price schedules per SKU per store

### What FreshFlowAlert does (this app — B2C)
A consumer-facing alert and tracking app that:
- Subscribes customers to price drop alerts for fresh products they care about
- Shows real-time prices and expected price trajectories for products near expiry
- Visualizes price evolution (history + AI forecast) per product
- Helps customers in need find the cheapest fresh food near them
- Builds environmental impact awareness (CO₂ saved, waste avoided)

---

## Architecture

### Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Recharts** — price evolution charts
- **Lucide React** — icons
- **Framer Motion** (available for enhanced animations)

### Key Directories
```
src/
  app/
    layout.tsx       — Root layout with global fonts/meta
    page.tsx         — Main app page (client component)
    globals.css      — Design system, animations, custom styles
  components/
    Header.tsx           — Sticky header with ticker tape
    HeroStats.tsx        — User savings stats + alert preferences
    FilterBar.tsx        — Search, category, store, sort filters
    ProductCard.tsx      — Individual product card with price badge
    PriceChart.tsx       — Recharts area chart (history + forecast)
    ProductDetailModal.tsx — Full-screen modal with detailed view
    ImpactSection.tsx    — Platform metrics + how it works section
  lib/
    data.ts          — Mock data, types, and data generation helpers
```

---

## Design System

### Colors (CSS variables in globals.css)
| Variable | Value | Use |
|---|---|---|
| `--green-deep` | `#0f3d1a` | Hero BG, headers, buttons |
| `--green-fresh` | `#2ea02e` | Accents, CTAs, positive |
| `--green-light` | `#7dd07d` | Soft accents |
| `--green-pale` | `#d7f2d7` | Backgrounds, tags |
| `--soil-warm` | `#c08e5c` | Earthy warmth, info |
| `--cream` | `#fefcf7` | Page background |
| `--ink` | `#1a1a1a` | Body text |
| `--muted` | `#6b7280` | Secondary text |

### Urgency colors
| Level | Color | Days to expiry |
|---|---|---|
| critical | Red (#dc2626) | ≤ 1 day |
| high | Orange (#ea580c) | 2–3 days |
| medium | Amber (#d97706) | 4–5 days |
| low | Green (#16a34a) | 6+ days |

### Typography
- **Display/headings**: Playfair Display (serif) — brand personality
- **Body/UI**: DM Sans — clean, readable
- **Mono/prices**: DM Mono — technical precision

### Components
- `.card-organic` — white card with green-tinted border + hover lift
- `.btn-primary` — gradient green rounded-pill button with shimmer
- `.price-drop-badge` — pulsing red badge for urgent alerts

---

## Data Model

### Product type (`src/lib/data.ts`)
```typescript
interface Product {
  id: string
  name: string
  category: string        // 'Fruits' | 'Vegetables' | 'Dairy & Cheese' | etc.
  emoji: string
  store: string
  storeLocation: string
  originalPrice: number
  currentPrice: number
  discount: number        // percent
  daysToExpiry: number
  expiryDate: string      // YYYY-MM-DD
  stock: number
  stockUnit: string
  priceHistory: PricePoint[]      // past price curve
  projectedPrices: PricePoint[]   // AI-predicted future curve
  savedPercent: number
  co2Saved: number
  isAlertOn: boolean
  urgency: 'critical' | 'high' | 'medium' | 'low'
  description: string
  nutritionScore: string  // A–E
  weight: string
}
```

### PricePoint
```typescript
interface PricePoint {
  date: string       // YYYY-MM-DD
  price: number
  originalPrice: number
  discount: number   // percent off original
}
```

---

## Features to Build Next

### Priority 1 — Core Features
- [ ] **Push notification settings** — per-product, per-category alert preferences
- [ ] **Store map view** — show partner stores on a map with current deals
- [ ] **My Alerts page** — dedicated view of all active alerts + history
- [ ] **Basket builder** — add alerted items to a deal basket

### Priority 2 — Enhanced UX
- [ ] **Product comparison** — compare price curves across similar products
- [ ] **Calendar view** — when to shop to maximize savings this week
- [ ] **Notification history** — log of all past price alerts sent
- [ ] **Social sharing** — share a deal with friends

### Priority 3 — Platform Integration
- [ ] **Real API integration** — replace mock data with FreshFlow API calls
- [ ] **User authentication** — sign-up, preferences, alert history persistence
- [ ] **Retailer portal link** — B2B demo view for store managers
- [ ] **Webhook consumer** — receive real-time price change events

---

## API Integration Points (Future)

When the FreshFlow Optimizer API is ready, replace mock data in `src/lib/data.ts` with:

```typescript
// GET /api/products?lat=...&lng=...&radius=5km
// GET /api/products/:id/price-history
// GET /api/products/:id/forecast
// POST /api/alerts { productId, userId, threshold }
// DELETE /api/alerts/:alertId
// GET /api/user/stats
```

---

## Running the App

```bash
npm install
npm run dev
# → http://localhost:3000
```

---

## Code Conventions

- All components are `'use client'` (future: use server components for data fetching)
- Use `clsx` for conditional classNames on complex elements
- Keep chart components separate from UI components
- Mock data generation functions live in `src/lib/data.ts`
- Urgency config objects (colors, labels) are co-located with components that use them
- Animation delays use inline styles with `animationDelay`

---

## Key Business Rules

1. **Price only goes down** — once a markdown is applied, FreshFlow never increases it
2. **Floor price** — typically ~30% of original price (configurable per retailer)
3. **Alert trigger** — default: when discount crosses 20%, 30%, 40%, 50% thresholds
4. **Expiry window** — FreshFlow activates markdowns at configurable days-before-expiry (default: 5 days)
5. **Stock threshold** — alerts suppress if stock < 2 units (to avoid customer disappointment)

---

## Environment Variables (to add to .env.local)

```
NEXT_PUBLIC_API_URL=https://api.freshflow.io
NEXT_PUBLIC_MAPBOX_TOKEN=pk.xxxxx
FRESHFLOW_API_KEY=sk-xxxxx  # server-side only
```
