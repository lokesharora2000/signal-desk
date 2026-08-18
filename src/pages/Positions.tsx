import { motion, AnimatePresence } from 'framer-motion'
import { useTradingStore } from '../store/useTradingStore'
import RiskBar from '../components/RiskBar'

export default function Positions() {
  const { positions, closePosition } = useTradingStore()

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold">Open positions</h1>
      <div className="space-y-3">
        <AnimatePresence>
          {positions.map((p) => {
            const pnlPct = ((p.ltp - p.entry) / p.entry) * 100
            return (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                className="rounded-xl border border-line bg-surface p-4 overflow-hidden"
              >
                <div className="flex items-center justify-between mb-3 gap-3 flex-wrap">
                  <div>
                    <div className="font-semibold">{p.symbol}</div>
                    <div className="text-xs text-muted">
                      {p.qty} shares @ ₹{p.entry.toLocaleString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`font-mono text-sm tnum font-semibold ${pnlPct >= 0 ? 'text-good' : 'text-critical'}`}>
                      {pnlPct >= 0 ? '+' : ''}
                      {pnlPct.toFixed(2)}%
                    </span>
                    <button
                      onClick={() => closePosition(p.id)}
                      className="text-xs font-semibold px-3 py-1 rounded-full border border-line hover:border-critical hover:text-critical"
                    >
                      Close
                    </button>
                  </div>
                </div>
                <RiskBar stop={p.stop} ltp={p.ltp} target={p.target} />
              </motion.div>
            )
          })}
        </AnimatePresence>
        {positions.length === 0 && (
          <div className="rounded-xl border border-dashed border-line p-8 text-center text-sm text-muted">
            No open positions.
          </div>
        )}
      </div>
    </div>
  )
}
