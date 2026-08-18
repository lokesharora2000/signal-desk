import StatTile from '../components/StatTile'
import EquityChart from '../components/EquityChart'
import { useTradingStore } from '../store/useTradingStore'
import { useInterval } from '../hooks/useInterval'

export default function Dashboard() {
  const { equity, watchlist, positions, tick } = useTradingStore()
  useInterval(tick, 2500)

  const latestEquity = equity[equity.length - 1].value
  const firstEquity = equity[0].value
  const equityDeltaPct = ((latestEquity - firstEquity) / firstEquity) * 100
  const topPicks = [...watchlist].sort((a, b) => b.score - a.score).slice(0, 4)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold">Dashboard</h1>
        <p className="mt-1 text-ink-2 text-sm">
          Live-simulated view of the trading session &mdash; prices tick every few seconds.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatTile
          label="Equity"
          value={`₹${latestEquity.toLocaleString()}`}
          delta={{ text: `${equityDeltaPct >= 0 ? '+' : ''}${equityDeltaPct.toFixed(1)}%`, positive: equityDeltaPct >= 0 }}
        />
        <StatTile label="Open positions" value={String(positions.length)} />
        <StatTile label="Top score" value={String(topPicks[0]?.score ?? '—')} />
        <StatTile label="Watchlist size" value={String(watchlist.length)} />
      </div>

      <div className="rounded-xl border border-line bg-surface p-5">
        <h2 className="font-semibold text-sm mb-3">Equity curve</h2>
        <EquityChart data={equity} />
      </div>

      <div className="rounded-xl border border-line bg-surface p-5">
        <h2 className="font-semibold text-sm mb-4">Top-ranked picks</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {topPicks.map((item) => (
            <div key={item.symbol} className="flex items-center justify-between rounded-lg border border-line px-3 py-2">
              <div>
                <div className="font-semibold text-sm">{item.symbol}</div>
                <div className="text-xs text-muted">{item.name}</div>
              </div>
              <div className={`font-mono text-sm tnum ${item.changePct >= 0 ? 'text-good' : 'text-critical'}`}>
                {item.changePct >= 0 ? '+' : ''}
                {item.changePct.toFixed(2)}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
