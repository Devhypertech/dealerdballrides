import { ArrowDownwardRounded, ArrowUpwardRounded } from '@mui/icons-material'
import { Box, Card, Stack, Typography } from '@mui/material'
import {
  CalendarTodayRounded,
  DirectionsCarRounded,
  ScheduleRounded,
  WalletRounded,
} from '@mui/icons-material'

export function StatCard({ title, value, trend, trendType, icon }) {
  const iconMap = {
    Car: DirectionsCarRounded,
    CalendarCheck2: CalendarTodayRounded,
    Wallet: WalletRounded,
    Clock3: ScheduleRounded,
  }
  const Icon = iconMap[icon] ?? DirectionsCarRounded

  return (
    <Card
      sx={{
        p: 2,
        height: '100%',
        bgcolor: 'background.paper',
        borderRadius: 2,
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: 'none',
        display: 'flex',
        flexDirection: 'column',
        minHeight: 110,
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Typography variant="body2" color="text.secondary">
            {title}
          </Typography>
          <Typography sx={{ mt: 1.2, fontSize: 26, lineHeight: 1, fontWeight: 800 }}>{value}</Typography>
        </Box>
        <Box
          sx={{
            p: 1,
            borderRadius: 2,
            border: '1px solid rgba(148,163,184,0.22)',
            bgcolor: 'rgba(148,163,184,0.08)',
            display: 'inline-flex',
          }}
        >
          <Icon fontSize="small" />
        </Box>
      </Stack>
      <Stack
        direction="row"
        spacing={0.6}
        alignItems="center"
        sx={{ mt: 'auto', pt: 1.2, color: trendType === 'negative' ? 'error.main' : 'success.main' }}
      >
        {trendType === 'negative' ? (
          <ArrowDownwardRounded sx={{ fontSize: 14 }} />
        ) : (
          <ArrowUpwardRounded sx={{ fontSize: 14 }} />
        )}
        <Typography variant="body2" fontWeight={600}>
          {trend}
        </Typography>
      </Stack>
    </Card>
  )
}

