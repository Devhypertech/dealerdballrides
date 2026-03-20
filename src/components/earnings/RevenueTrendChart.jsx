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
import { useMemo } from 'react'

function TrendTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const value = payload[0]?.value
  return (
    <Box
      sx={{
        border: '1px solid rgba(148,163,184,0.25)',
        bgcolor: 'rgba(15,23,42,0.86)',
        borderRadius: 2,
        p: 1,
        minWidth: 120,
      }}
    >
      <Typography sx={{ fontSize: 12, color: 'rgba(148,163,184,0.9)', fontWeight: 700 }}>{label}</Typography>
      <Typography sx={{ mt: 0.5, fontSize: 14, fontWeight: 800, color: '#fff' }}>${Number(value).toLocaleString()}</Typography>
    </Box>
  )
}

export function RevenueTrendChart({ data }) {
  const yTicks = useMemo(() => [0, 6500, 13000, 19500, 26000], [])

  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: '#282828',
        backgroundColor: '#282828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        height: '100%',
      }}
    >
      <CardContent sx={{ p: 2.5, display: 'flex', flexDirection: 'column', height: '100%', '&:last-child': { pb: 2.5 } }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 900, fontSize: 16, color: '#fff' }}>
            Revenue Trend
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Monthly earnings over the last 7 months
          </Typography>
        </Box>

        <Box sx={{ mt: 2.25, flex: 1, minHeight: 240 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 8, right: 10, bottom: 8, left: -10 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(148,163,184,0.18)" />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'rgba(148,163,184,0.9)', fontSize: 12, fontWeight: 600 }}
              />
              <YAxis
                ticks={yTicks}
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'rgba(148,163,184,0.75)', fontSize: 12, fontWeight: 600 }}
                domain={[0, 26000]}
              />
              <Tooltip content={<TrendTooltip />} />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#60a5fa"
                strokeWidth={3}
                dot={{ r: 3, fill: '#60a5fa', stroke: '#282828', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: '#60a5fa', stroke: '#1C1C1C', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  )
}

