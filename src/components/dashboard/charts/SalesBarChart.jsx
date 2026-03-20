import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartTooltip } from './ChartTooltip'

export function SalesBarChart({ data }) {
  return (
    <div className="h-[260px] w-full text-muted">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border) / 0.7)" />
          <XAxis
            dataKey="region"
            tickLine={false}
            axisLine={false}
            tick={{ fill: 'currentColor', fontSize: 12 }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fill: 'currentColor', fontSize: 12 }}
          />
          <Tooltip content={<ChartTooltip />} />
          <Bar
            dataKey="vehicles"
            radius={[10, 10, 0, 0]}
            fill="hsl(var(--color-primary) / 0.7)"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

