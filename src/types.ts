export interface WatchlistItem {
  symbol: string
  name: string
  score: number
  price: number
  changePct: number
  signal: 'buy' | 'watch' | 'hold'
  spark: number[]
}

export interface Position {
  id: string
  symbol: string
  entry: number
  ltp: number
  stop: number
  target: number
  qty: number
}

export interface Trade {
  id: string
  symbol: string
  side: 'buy' | 'sell'
  qty: number
  price: number
  date: string
  notes?: string
}

export interface EquityPoint {
  t: number
  value: number
}
