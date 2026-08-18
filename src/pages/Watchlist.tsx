import { useState } from 'react'
import DataTable, { type Column } from '../components/DataTable'
import { useTradingStore } from '../store/useTradingStore'
import type { WatchlistItem } from '../types'
import { useInterval } from '../hooks/useInterval'

const SIGNAL_STYLE: Record<WatchlistItem['signal'], string> = {
  buy: 'bg-good/15 text-good',
  watch: 'bg-warning/15 text-warning',
  hold: 'bg-surface-2 text-ink-2',
}

export default function Watchlist() {
  const { watchlist, tick } = useTradingStore()
  useInterval(tick, 2500)
  const [filter, setFilter] = useState<'all' | WatchlistItem['signal']>('all')

  const rows = filter === 'all' ? watchlist : watchlist.filter((w) => w.signal === filter)

  const columns: Column<WatchlistItem>[] = [
    { key: 'symbol', header: 'Symbol', sortable: true },
    { key: 'score', header: 'Score', align: 'right', sortable: true },
    {
      key: 'price',
      header: 'LTP',
      align: 'right',
      sortable: true,
      render: (row) => `₹${row.price.toLocaleString()}`,
    },
    {
      key: 'changePct',
      header: 'Chg',
      align: 'right',
      sortable: true,
      render: (row) => (
        <span className={row.changePct >= 0 ? 'text-good' : 'text-critical'}>
          {row.changePct >= 0 ? '+' : ''}
          {row.changePct.toFixed(2)}%
        </span>
      ),
    },
    {
      key: 'signal',
      header: 'Signal',
      render: (row) => (
        <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold uppercase ${SIGNAL_STYLE[row.signal]}`}>
          {row.signal}
        </span>
      ),
    },
  ]

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-extrabold">Watchlist</h1>
        <div className="flex gap-1 rounded-full border border-line p-1">
          {(['all', 'buy', 'watch', 'hold'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                filter === f ? 'bg-accent/15 text-accent' : 'text-ink-2'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-line bg-surface p-4">
        <DataTable columns={columns} rows={rows} rowKey={(r) => r.symbol} />
      </div>
    </div>
  )
}
