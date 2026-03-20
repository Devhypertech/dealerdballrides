import { Box, Card, CardContent, Stack, Typography } from '@mui/material'
import { revenueBreakdownRows } from '../../data/earnings'

function toneColor(tone) {
  if (tone === 'negative') return '#f87171'
  return '#4ade80'
}

export function RevenueBreakdownCard({ rows = revenueBreakdownRows, payoutRow }) {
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
      <CardContent sx={{ p: 2.5 }}>
        <Typography variant="h6" sx={{ fontWeight: 900, fontSize: 16, color: '#fff' }}>
          Revenue Breakdown
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Detailed financial summary for February 2026
        </Typography>

        <Stack spacing={1.25} sx={{ mt: 2.25 }}>
          {rows.map((r) => (
            <Box
              key={r.key}
              sx={{
                borderRadius: 2,
                border: '1px solid rgba(255,255,255,0.06)',
                bgcolor: 'rgba(255,255,255,0.03)',
                px: 2,
                py: 1.25,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.02)',
              }}
            >
              <Typography sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'rgba(255,255,255,0.88)', fontWeight: 700, fontSize: 13 }}>
                {r.showRedDot ? (
                  <Box sx={{ width: 7, height: 7, borderRadius: 999, bgcolor: '#ef4444', boxShadow: '0 0 0 3px rgba(239,68,68,0.12)' }} />
                ) : null}
                {r.label}
              </Typography>

              <Typography
                sx={{
                  color: toneColor(r.tone),
                  fontWeight: 900,
                  fontSize: 13,
                  letterSpacing: 0.1,
                }}
              >
                {r.amountText}
              </Typography>
            </Box>
          ))}

          <Box
            sx={{
              borderRadius: 2,
              border: '1px solid rgba(34,197,94,0.18)',
              bgcolor: 'rgba(34,197,94,0.08)',
              px: 2,
              py: 1.35,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography sx={{ color: 'rgba(255,255,255,0.92)', fontWeight: 800, fontSize: 13 }}>
              {payoutRow?.label}
            </Typography>
            <Typography sx={{ color: '#4ade80', fontWeight: 900, fontSize: 13 }}>{payoutRow?.amountText}</Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}

