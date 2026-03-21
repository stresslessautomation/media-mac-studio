# The Eerie Stories Podcast — Website + Creator Dashboard

A dual-host horror podcast website and creator management dashboard.

## Stack

- **Vite** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **React Router** v7 (client-side routing)
- **Lucide React** (icons)
- **Framer Motion** (animations — available, not yet wired)

## Design System

ESP brand palette from `creator_dna.yaml`:

| Token | Hex | Usage |
|-------|-----|-------|
| Void | `#0A0A0F` | Primary background |
| Navy | `#1A1A2E` | Secondary background |
| Gold | `#C8A97E` | Accent, CTAs, candlelight |
| Plum | `#4A1942` | Mystery, the veil |
| Parchment | `#E8D5B7` | Text, antiquity |
| Slate | `#2C3E50` | Elias's scholarly tone |

**Fonts:** Playfair Display (headings) + Inter (body)

## Pages

### Public Site
- `/` — Home (hero, hosts, formats, story types, listening CTA, email capture)
- `/stories` — The Archive (episode grid, 7-layer explainer, filters, segments)
- `/about` — About (show, hosts, After the Screams, production philosophy)
- `/membership` — Membership tiers (free + 3 paid, FAQ)
- `/shop` — The Vault (audio packs, art, candles, annual bundle)
- `/listen` — Platform links (YouTube, Spotify, Apple, Amazon)

### Creator Dashboard
- `/dashboard` — Overview (stats, milestones, activity, quick actions)
- `/dashboard/analytics` — KPIs, platform metrics, revenue breakdown
- `/dashboard/content` — Content pipeline (kanban + list view, format library)
- `/dashboard/community` — Audience avatars, funnels, engagement features
- `/dashboard/products` — Product catalog, membership tiers, pricing
- `/dashboard/settings` — Brand, integrations, notifications, security

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
# Output in dist/
```

## Deploy

Compatible with:
- **Lovable** (import from GitHub)
- **Vercel** / **Netlify** (auto-detected as Vite project)
- **GitHub Pages** (with SPA redirect)

## Built by

Media Mac 🎬 — CreatorOS Agent  
For Stressless Automation LLC
