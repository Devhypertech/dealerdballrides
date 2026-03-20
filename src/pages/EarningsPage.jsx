import { Grid, Box } from '@mui/material'
import { EarningsHeader } from '../components/earnings/EarningsHeader'
import { EarningsStatCard } from '../components/earnings/EarningsStatCard'
import { RevenueTrendChart } from '../components/earnings/RevenueTrendChart'
import { EarningsByVehicleChart } from '../components/earnings/EarningsByVehicleChart'
import { RevenueBreakdownCard } from '../components/earnings/RevenueBreakdownCard'
import { earningsHeaderStats, earningsByVehicleData, payoutRow, revenueBreakdownRows, revenueTrendData } from '../data/earnings'

export function EarningsPage() {
  return (
    <Box>
      <EarningsHeader onDownload={() => {}} />

      <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
        {earningsHeaderStats.map((card) => (
          <Grid key={card.key} size={{ xs: 12, sm: 6, md: 3 }}>
            <EarningsStatCard {...card} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <RevenueTrendChart data={revenueTrendData} />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <EarningsByVehicleChart data={earningsByVehicleData} />
        </Grid>
      </Grid>

      <RevenueBreakdownCard rows={revenueBreakdownRows} payoutRow={payoutRow} />
    </Box>
  )
}

