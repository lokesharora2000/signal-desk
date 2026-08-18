import { useState, type FormEvent } from 'react'
import { useTradingStore } from '../store/useTradingStore'

export default function Journal() {
  const { trades, addTrade } = useTradingStore()
  const [symbol, setSymbol] = useState('')
  const [side, setSide] = useState<'buy' | 'sell'>('buy')
  const [qty, setQty] = useState('')
  const [price, setPrice] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const qtyNum = Number(qty)
    const priceNum = Number(price)

    if (!symbol.trim()) return setError('Symbol is required.')
    if (!Number.isFinite(qtyNum) || qtyNum <= 0) return setError('Quantity must be a positive number.')
    if (!Number.isFinite(priceNum) || priceNum <= 0) return setError('Price must be a positive number.')

    setError(null)
    addTrade({
      symbol: symbol.toUpperCase(),
      side,
      qty: qtyNum,
      price: priceNum,
      date: new Date().toISOString().slice(0, 10),
      notes: notes.trim() || undefined,
    })
    setSymbol('')
    setQty('')
    setPrice('')
    setNotes('')
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-extrabold">Trade journal</h1>

      <form onSubmit={handleSubmit} className="rounded-xl border border-line bg-surface p-5 grid sm:grid-cols-2 gap-4">
        <label className="text-sm">
          <span className="block mb-1 font-semibold text-ink-2">Symbol</span>
          <input
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            className="w-full rounded-lg border border-line bg-canvas px-3 py-2"
            placeholder="TATASTEEL"
          />
        </label>
        <label className="text-sm">
          <span className="block mb-1 font-semibold text-ink-2">Side</span>
          <select
            value={side}
            onChange={(e) => setSide(e.target.value as 'buy' | 'sell')}
            className="w-full rounded-lg border border-line bg-canvas px-3 py-2"
          >
            <option value="buy">Buy</option>
            <option value="sell">Sell</option>
          </select>
        </label>
        <label className="text-sm">
          <span className="block mb-1 font-semibold text-ink-2">Quantity</span>
          <input
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            inputMode="numeric"
            className="w-full rounded-lg border border-line bg-canvas px-3 py-2"
            placeholder="40"
          />
        </label>
        <label className="text-sm">
          <span className="block mb-1 font-semibold text-ink-2">Price</span>
          <input
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            inputMode="decimal"
            className="w-full rounded-lg border border-line bg-canvas px-3 py-2"
            placeholder="158.40"
          />
        </label>
        <label className="text-sm sm:col-span-2">
          <span className="block mb-1 font-semibold text-ink-2">Notes</span>
          <input
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full rounded-lg border border-line bg-canvas px-3 py-2"
            placeholder="Why this trade?"
          />
        </label>
        {error && <div className="sm:col-span-2 text-sm text-critical">{error}</div>}
        <div className="sm:col-span-2">
          <button type="submit" className="rounded-full bg-accent text-white font-semibold text-sm px-5 py-2">
            Log trade
          </button>
        </div>
      </form>

      <div className="rounded-xl border border-line bg-surface p-4 overflow-x-auto">
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="text-left text-xs uppercase text-muted">
              <th className="pb-2">Date</th>
              <th className="pb-2">Symbol</th>
              <th className="pb-2">Side</th>
              <th className="pb-2 text-right">Qty</th>
              <th className="pb-2 text-right">Price</th>
              <th className="pb-2">Notes</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((t) => (
              <tr key={t.id} className="border-t border-line">
                <td className="py-2 font-mono tnum">{t.date}</td>
                <td className="py-2 font-semibold">{t.symbol}</td>
                <td className={`py-2 capitalize ${t.side === 'buy' ? 'text-good' : 'text-critical'}`}>{t.side}</td>
                <td className="py-2 text-right font-mono tnum">{t.qty}</td>
                <td className="py-2 text-right font-mono tnum">₹{t.price.toLocaleString()}</td>
                <td className="py-2 text-ink-2">{t.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
