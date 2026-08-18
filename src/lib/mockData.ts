import type { WatchlistItem, Position, EquityPoint, Trade } from '../types'

// Deterministic PRNG so the initial seed data is stable across reloads.
function seededRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const rng = seededRandom(2024)

const TICKERS: Array<{ symbol: string; name: string }> = [
  { symbol: 'TATASTEEL', name: 'Tata Steel Ltd' },
  { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd' },
  { symbol: 'INFY', name: 'Infosys Ltd' },
  { symbol: 'BAJFINANCE', name: 'Bajaj Finance' },
  { symbol: 'ADANIPORTS', name: 'Adani Ports' },
  { symbol: 'SUNPHARMA', name: 'Sun Pharma' },
]

export function makeWatchlist(): WatchlistItem[] {
  return TICKERS.map(({ symbol, name }) => {
    const score = Math.round(55 + rng() * 40)
    const changePct = rng() * 4 - 1.4
    const price = Math.round(400 + rng() * 2200)
    const spark = Array.from({ length: 14 }, () => 40 + rng() * 40)
    const signal: WatchlistItem['signal'] = score > 78 ? 'buy' : score > 62 ? 'watch' : 'hold'
    return { symbol, name, score, price, changePct, signal, spark }
  })
}

export function makePositions(): Position[] {
  return [
    { id: 'p1', symbol: 'TATASTEEL', entry: 158.4, ltp: 161.9, stop: 154.0, target: 168.0, qty: 40 },
    { id: 'p2', symbol: 'HDFCBANK', entry: 1642, ltp: 1629, stop: 1608, target: 1690, qty: 6 },
    { id: 'p3', symbol: 'INFY', entry: 1810, ltp: 1838, stop: 1774, target: 1865, qty: 5 },
  ]
}

export function makeEquityCurve(points = 40): EquityPoint[] {
  const curve: EquityPoint[] = []
  let value = 500000
  for (let i = 0; i < points; i++) {
    const drift = 1 + (rng() - 0.42) * 0.012
    value = Math.max(480000, value * drift)
    curve.push({ t: i, value: Math.round(value) })
  }
  return curve
}

export function makeTrades(): Trade[] {
  return [
    { id: 't1', symbol: 'TATASTEEL', side: 'buy', qty: 40, price: 158.4, date: '2026-08-12', notes: 'Technical + sentiment aligned' },
    { id: 't2', symbol: 'HDFCBANK', side: 'buy', qty: 6, price: 1642, date: '2026-08-12', notes: 'ML probability 0.81' },
    { id: 't3', symbol: 'INFY', side: 'buy', qty: 5, price: 1810, date: '2026-08-13', notes: 'Breakout confirmed' },
  ]
}
