import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts'
import type { EquityPoint } from '../types'

interface EquityChartProps {
  data: EquityPoint[]
}

export default function EquityChart({ data }: EquityChartProps) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="equityFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(var(--color-accent))" stopOpacity={0.3} />
            <stop offset="100%" stopColor="rgb(var(--color-accent))" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="rgb(var(--color-line))" vertical={false} />
        <XAxis dataKey="t" hide />
        <YAxis domain={['dataMin - 5000', 'dataMax + 5000']} hide />
        <Tooltip
          formatter={(value) => [`₹${Number(value).toLocaleString()}`, 'Equity']}
          labelFormatter={() => ''}
          contentStyle={{
            background: 'rgb(var(--color-surface))',
            border: '1px solid rgb(var(--color-line))',
            borderRadius: 8,
            fontSize: 12,
          }}
        />
        <Area type="monotone" dataKey="value" stroke="rgb(var(--color-accent))" strokeWidth={2} fill="url(#equityFill)" />
      </AreaChart>
    </ResponsiveContainer>
  )
}
