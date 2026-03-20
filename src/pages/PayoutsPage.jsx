import { Box, Stack } from '@mui/material'
import { payoutHistoryRows, payoutMethod, payoutSchedule } from '../data/payouts'
import { PayoutsHeader } from '../components/payouts/PayoutsHeader'
import { PayoutsSummaryCards } from '../components/payouts/PayoutsSummaryCards'
import { PayoutMethodCard } from '../components/payouts/PayoutMethodCard'
import { PayoutHistoryTable } from '../components/payouts/PayoutHistoryTable'
import { PayoutScheduleCard } from '../components/payouts/PayoutScheduleCard'

export function PayoutsPage() {
  return (
    <Box>
      <PayoutsHeader onDownload={() => {}} />
      <PayoutsSummaryCards />

      <Stack spacing={2.5} sx={{ mt: 0 }}>
        <PayoutMethodCard method={{ ...payoutMethod, subtitle: 'Your primary payout account' }} />
        <PayoutHistoryTable rows={payoutHistoryRows} />
        <PayoutScheduleCard schedule={payoutSchedule} />
      </Stack>
    </Box>
  )
}

