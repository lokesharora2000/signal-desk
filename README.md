# Signal Desk

A concept trading dashboard for an intraday NSE trading bot, built with a real modern frontend
stack: **React 18 + TypeScript + Vite + Tailwind CSS + Zustand + React Router + Framer Motion +
Recharts**. It replaces the Streamlit dashboard in the underlying `trading-bot` project.

Features:

- Client-side routing across four pages (Dashboard / Watchlist / Positions / Journal)
- Global state via a typed Zustand store, with a simulated "live" price tick every 2.5s
- A generic, reusable, sortable `<DataTable<T>>` component
- A Recharts equity curve with a themed tooltip and gradient fill
- Framer Motion page transitions and animated position removal
- Dark/light theme, persisted to `localStorage` via a custom `useLocalStorage` hook
- A validated trade-entry form (no library — plain controlled inputs + manual validation)
- Fully typed with TypeScript in strict mode

## Running it locally

This machine didn't have Node.js installed, so this project has **not** been built or
type-checked yet — do that before you rely on it:

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks with tsc, then builds to dist/
npm run preview   # serve the production build locally
```

If `npm run build` throws a type error, it's almost certainly a small one (a prop name, an
import) — the code follows standard, well-documented patterns for this stack, but it was
hand-written without a compiler in the loop.

## Getting a live URL

**Fastest — no install needed:** go to [stackblitz.com](https://stackblitz.com), choose
"Import from GitHub" (after you push this folder to a repo) or drag this folder into
[bolt.new](https://bolt.new) / StackBlitz's upload flow. It runs Node in-browser and gives you
a shareable live URL in seconds.

**Permanent, custom domain:** push this folder to a GitHub repo, then either

- import it at [vercel.com/new](https://vercel.com/new) (auto-detects Vite, zero config), or
- run `npm run build` locally and drag the resulting `dist/` folder onto
  [app.netlify.com/drop](https://app.netlify.com/drop) for an instant static deploy.

Either gives you a real, live, deployed link to put in your portfolio.
