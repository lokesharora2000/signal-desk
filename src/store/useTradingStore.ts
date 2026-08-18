import { create } from 'zustand'
import type { WatchlistItem, Position, EquityPoint, Trade } from '../types'
import { makeWatchlist, makePositions, makeEquityCurve, makeTrades } from '../lib/mockData'

interface TradingState {
  watchlist: WatchlistItem[]
  positions: Position[]
  equity: EquityPoint[]
  trades: Trade[]
  tick: () => void
  closePosition: (id: string) => void
  addTrade: (trade: Omit<Trade, 'id'>) => void
}

export const useTradingStore = create<TradingState>()((set) => ({
  watchlist: makeWatchlist(),
  positions: makePositions(),
  equity: makeEquityCurve(),
  trades: makeTrades(),

  tick: () =>
    set((state) => {
      const nextWatchlist = state.watchlist.map((item) => {
        const drift = (Math.random() - 0.48) * 0.6
        const price = Math.max(1, item.price * (1 + drift / 100))
        const spark = [...item.spark.slice(1), 40 + Math.random() * 40]
        return { ...item, price: Math.round(price), changePct: item.changePct + drift * 0.1, spark }
      })

      const last = state.equity[state.equity.length - 1]
      const nextEquity = [
        ...state.equity.slice(1),
        { t: last.t + 1, value: Math.round(last.value * (1 + (Math.random() - 0.47) * 0.004)) },
      ]

      return { watchlist: nextWatchlist, equity: nextEquity }
    }),

  closePosition: (id) => set((state) => ({ positions: state.positions.filter((p) => p.id !== id) })),

  addTrade: (trade) =>
    set((state) => ({
      trades: [{ ...trade, id: crypto.randomUUID() }, ...state.trades],
    })),
}))
