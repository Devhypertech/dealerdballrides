import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Box, Card, CardContent, Typography } from '@mui/material'

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs text-zinc-200">
      <p className="text-zinc-400">{label}</p>
      <p className="mt-1 font-semibold">${payload[0].value.toLocaleString()}</p>
    </div>
  )
}

export function EarningsChartCard({ data }) {
  return (
    <Card
      sx={{
        height: '100%',
        minHeight: 330,
        bgcolor: 'background.paper',
        borderRadius: 2,
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: 'none',
      }}
    >
      <CardContent
        sx={{
          p: 2.2,
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          '&:last-child': { pb: 2.2 },
        }}
      >
        <Typography variant="h6" sx={{ fontSize: 15, fontWeight: 900 }}>
          Monthly Earnings
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.55 }}>
          Last 7 months performance
        </Typography>

        <Box sx={{ mt: 2.0, flex: 1, minHeight: 190 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 6, right: 8, bottom: 8, left: -14 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="#2a3648" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis hide />
              <Tooltip content={<ChartTooltip />} />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#60a5fa"
                strokeWidth={3}
                dot={{ r: 0 }}
                activeDot={{ r: 5, fill: '#60a5fa', stroke: '#1C1C1C', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>

        <Box sx={{ mt: 1.6, borderTop: '1px solid rgba(51,65,85,0.55)', pt: 1.6, textAlign: 'center' }}>
          <Typography sx={{ fontSize: 28, lineHeight: 1, fontWeight: 800 }}>$24,500</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.4, fontWeight: 600 }}>
            This month
          </Typography>
        </Box>
      </CardContent>
    </Card>
  )
}

