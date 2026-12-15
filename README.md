# Tech Business

A browser-based technology company simulator.

## Stack
- Next.js App Router + TypeScript
- React client-side simulation prototype
- Custom 2D office scene (CSS-based), designed to be replaceable by a richer renderer later

## Development

```bash
npm install
npm run dev
```

## Current prototype
- Company-name onboarding
- Dashboard with a 2D office projection
- Company management: hiring, workstation/PC selection, employee training
- Product design from available components with live cost calculation
- Research tree with task progress

The initial version uses local client state and sample data. Persistence, simulation rules, suppliers, NPC companies, patents and the full economy will be introduced incrementally.
