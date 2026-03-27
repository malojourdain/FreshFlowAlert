# 🌿 FreshFlowAlert

> **Smart price drop alerts for fresh food** — helping consumers save money and supermarkets cut waste.

---

## What is FreshFlowAlert?

FreshFlowAlert is the **consumer-facing companion app** to the [FreshFlow Optimizer](https://freshflow.io) SaaS platform.

As fresh products approach their best-before date, FreshFlow's AI pricing engine continuously marks down prices — and FreshFlowAlert notifies shoppers the moment those deals become available.

**Everyone wins:**
- 🛒 **Consumers** buy great food at a discount
- 🏪 **Supermarkets** recover revenue instead of writing off waste
- 🌍 **The planet** sees less food in landfill

---

## Features

| Feature | Description |
|---|---|
| 🔔 Real-time alerts | Get notified when products hit your discount threshold |
| 📈 Price evolution | See historical price curves and AI-forecasted future drops |
| ⏰ Urgency indicators | Visual urgency levels based on days to expiry |
| 🗺 Store locator | Find partner stores near you with active deals |
| 🌱 Impact tracker | Your personal CO₂ saved and money rescued |
| 🎯 Smart filters | Filter by category, store, urgency level, or alerts only |

---

## Tech Stack

- **Next.js 14** — App Router, React Server Components ready
- **TypeScript** — end-to-end type safety
- **Tailwind CSS** — utility-first styling
- **Recharts** — interactive price evolution charts
- **Lucide React** — icon system
- **Playfair Display + DM Sans** — brand typography

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
freshflowalert/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Main app page
│   │   └── globals.css         # Design system + animations
│   ├── components/
│   │   ├── Header.tsx          # Ticker tape + sticky nav
│   │   ├── HeroStats.tsx       # User savings dashboard
│   │   ├── FilterBar.tsx       # Search + filter controls
│   │   ├── ProductCard.tsx     # Deal card with alert toggle
│   │   ├── PriceChart.tsx      # Recharts price history/forecast
│   │   ├── ProductDetailModal.tsx  # Full detail sheet
│   │   └── ImpactSection.tsx   # Platform metrics + explainer
│   └── lib/
│       └── data.ts             # Mock data + TypeScript types
├── CLAUDE.md                   # Claude Code context file
└── README.md
```

---

## About FreshFlow Optimizer

FreshFlowAlert connects to the **FreshFlow Optimizer** — a B2B SaaS platform for grocery retailers that:

1. Ingests real-time POS data, stock levels, and historical sales
2. Predicts remaining demand per SKU using ML models
3. Generates optimal markdown schedules that clear stock without sacrificing margin
4. Integrates with existing POS systems via REST API

**Interested in deploying FreshFlow for your store?** [Contact us →](mailto:retailers@freshflow.io)

---

## Contributing

See [`CLAUDE.md`](./CLAUDE.md) for detailed technical context, data models, and development roadmap — optimised for Claude Code.

---

*Made with 🌿 to fight food waste*
