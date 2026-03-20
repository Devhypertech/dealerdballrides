import {
  AttachMoneyRounded,
  CalendarMonthRounded,
  PaidRounded,
  ScheduleRounded,
  WalletRounded,
} from '@mui/icons-material'
import { Box, Card, Grid, Stack, Typography } from '@mui/material'
import { payoutSummaryCards } from '../../data/payouts'

const iconMap = {
  AttachMoney: AttachMoneyRounded,
  Schedule: ScheduleRounded,
  Paid: PaidRounded,
  Wallet: WalletRounded,
  CalendarMonth: CalendarMonthRounded,
}

function StatCard({ title, value, subtext, icon, tint, tintBorder, iconColor }) {
  const Icon = iconMap[icon] ?? AttachMoneyRounded

  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        bgcolor: '#282828',
        backgroundColor: '#282828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        px: 2,
        py: 1.75,
        boxShadow: 'none',
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontWeight: 600, fontSize: 12 }}>
            {title}
          </Typography>
          <Typography sx={{ mt: 1, fontSize: 28, lineHeight: 1.05, fontWeight: 800, color: '#fff' }}>{value}</Typography>
          <Typography variant="body2" sx={{ mt: 0.75, color: 'rgba(148,163,184,0.9)', fontSize: 12, fontWeight: 600 }}>
            {subtext}
          </Typography>
        </Box>

        <Box
          sx={{
            p: 1.1,
            borderRadius: 2,
            bgcolor: tint ?? 'rgba(59,130,246,0.16)',
            border: `1px solid ${tintBorder ?? 'rgba(59,130,246,0.35)'}`,
            color: iconColor ?? '#60a5fa',
            flex: '0 0 auto',
          }}
        >
          <Icon sx={{ fontSize: 22 }} />
        </Box>
      </Stack>
    </Card>
  )
}

export function PayoutsSummaryCards() {
  return (
    <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
      {payoutSummaryCards.map((card) => (
        <Grid key={card.key} size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard {...card} />
        </Grid>
      ))}
    </Grid>
  )
}

