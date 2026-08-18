interface RiskBarProps {
  stop: number
  ltp: number
  target: number
}

export default function RiskBar({ stop, ltp, target }: RiskBarProps) {
  const range = target - stop
  const frac = Math.max(0, Math.min(1, (ltp - stop) / range))
  const positive = ltp >= (stop + target) / 2

  return (
    <div>
      <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden">
        <div
          className={`h-full rounded-full ${positive ? 'bg-good' : 'bg-critical'}`}
          style={{ width: `${frac * 100}%` }}
        />
      </div>
      <div className="mt-1 flex justify-between text-[11px] font-mono text-muted tnum">
        <span>{stop.toLocaleString()}</span>
        <span>{ltp.toLocaleString()}</span>
        <span>{target.toLocaleString()}</span>
      </div>
    </div>
  )
}
