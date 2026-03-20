import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Box, Card, CardContent, Typography } from '@mui/material'
import { useMemo } from 'react'

function VehicleTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const value = payload[0]?.value
  return (
    <Box
      sx={{
        border: '1px solid rgba(148,163,184,0.25)',
        bgcolor: 'rgba(15,23,42,0.86)',
        borderRadius: 2,
        p: 1,
        minWidth: 140,
      }}
    >
      <Typography sx={{ fontSize: 12, color: 'rgba(148,163,184,0.9)', fontWeight: 700 }}>{label}</Typography>
      <Typography sx={{ mt: 0.5, fontSize: 14, fontWeight: 800, color: '#fff' }}>
        ${Number(value).toLocaleString()}
      </Typography>
    </Box>
  )
}

export function EarningsByVehicleChart({ data }) {
  const yTicks = useMemo(() => [0, 2000, 4000, 6000, 8000], [])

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
            Earnings by Vehicle
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            This month’s performance
          </Typography>
        </Box>

        <Box sx={{ mt: 2.25, flex: 1, minHeight: 240 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, bottom: 10, left: -10 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(148,163,184,0.18)" />
              <XAxis
                dataKey="vehicle"
                axisLine={false}
                tickLine={false}
                interval={0}
                tick={{ fill: 'rgba(148,163,184,0.78)', fontSize: 11, fontWeight: 600, angle: -35, textAnchor: 'end' }}
                height={70}
              />
              <YAxis
                ticks={yTicks}
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'rgba(148,163,184,0.75)', fontSize: 12, fontWeight: 600 }}
                domain={[0, 8000]}
              />
              <Tooltip content={<VehicleTooltip />} />
              <Bar dataKey="value" fill="#60a5fa" radius={[8, 8, 0, 0]} barSize={34} />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  )
}

