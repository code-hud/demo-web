# demo-web — On-Call Quests Interface

A gamified frontend for Hud's "On-Call Quests" demo experience. Built with
Vite + React + TypeScript, matching Hud's design system exactly.

## Screens

### Quest Board (`/`)

Post-signup landing page showing 6 issue "quests" as cards, filterable by
stack (Node.js / Python). Left rail shows the operator's engineering level
(L1 Junior → L5 Principal), XP progress, and shift stats.

### Quest Detail: The Checkout Meltdown (`/quest/checkout-meltdown`)

A 5-step guided flow:

1. **Brief** — P95 latency chart showing the 8× regression after deploy
2. **Forensic** — The captured `cart` argument + OTel-vs-Hud side-by-side
3. **Connect agent** — MCP one-liner + config + tool list
4. **Agent fix** — Simulated transcript with `hud-get-forensics`/`hud-query`
   calls and the diff
5. **Resolved** — XP award, level up, "connect your service" bridge

## Design system

Matches Hud's tokens exactly:

- Accent turquoise: `#0fe8d3`
- Near-black grounds: `#101012` / `#16161a` / `#1d1d1f`
- Font: Plus Jakarta Sans
- Severity: red `#f26672` / orange `#ff9030` / yellow `#ffdb31`
- Special CTA gradient: `linear-gradient(142deg, #fff, #f9baf9, #9470fd)`

## Running

```bash
cd demo-web
npm install
npm run dev
```

Then open `http://localhost:5173`.

## Building

```bash
npm run build
npm run preview
```
