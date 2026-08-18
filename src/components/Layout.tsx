import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const NAV = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/watchlist', label: 'Watchlist', end: false },
  { to: '/positions', label: 'Positions', end: false },
  { to: '/journal', label: 'Journal', end: false },
]

export default function Layout() {
  const [dark, setDark] = useLocalStorage('signal-desk-theme', true)
  const location = useLocation()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <div className="min-h-full flex flex-col">
      <header className="sticky top-0 z-30 border-b border-line bg-canvas/85 backdrop-blur">
        <div className="mx-auto max-w-6xl px-6 py-3 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2 font-extrabold">
            <span className="w-2 h-2 rounded-full bg-good shadow-[0_0_0_3px_rgba(12,163,12,0.15)]" />
            Signal Desk
          </div>
          <nav className="flex gap-1">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                    isActive ? 'bg-accent/15 text-accent' : 'text-ink-2 hover:text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <button
            onClick={() => setDark((d) => !d)}
            className="text-xs font-semibold px-3 py-1.5 rounded-full border border-line hover:border-accent"
            aria-label="Toggle color theme"
          >
            {dark ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </header>

      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mx-auto max-w-6xl w-full px-6 py-8 flex-1"
      >
        <Outlet />
      </motion.main>

      <footer className="border-t border-line py-6">
        <div className="mx-auto max-w-6xl px-6 text-xs text-muted">
          Concept dashboard for a real intraday trading system (FastAPI + XGBoost backend on GitHub). All data on this page is simulated.
        </div>
      </footer>
    </div>
  )
}
