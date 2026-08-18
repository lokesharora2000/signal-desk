interface StatTileProps {
  label: string
  value: string
  delta?: { text: string; positive: boolean }
}

export default function StatTile({ label, value, delta }: StatTileProps) {
  return (
    <div className="rounded-xl border border-line bg-surface px-4 py-4">
      <div className="text-xs uppercase tracking-wide text-muted">{label}</div>
      <div className="mt-2 flex items-baseline gap-2 font-mono text-2xl font-semibold tnum">
        {value}
        {delta && (
          <span className={`text-sm font-sans font-semibold ${delta.positive ? 'text-good' : 'text-critical'}`}>
            {delta.text}
          </span>
        )}
      </div>
    </div>
  )
}
