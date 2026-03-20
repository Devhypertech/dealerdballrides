import { BookingTable } from '../components/dashboard/BookingTable'
import { EarningsChartCard } from '../components/dashboard/EarningsChartCard'
import { SectionHeader } from '../components/dashboard/SectionHeader'
import { StatCard } from '../components/dashboard/StatCard'
import { VehicleCard } from '../components/dashboard/VehicleCard'
import { bookings, fleetVehicles, monthlyEarnings, statCards } from '../data/dashboardOverview'
import { Box, Grid, Typography } from '@mui/material'

export function DashboardOverviewPage() {
  return (
    <Box>
      <Box sx={{ mb: 2.5 }}>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>
          Dashboard Overview
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.65, fontWeight: 600 }}>
          Welcome back! Here&apos;s what&apos;s happening with your fleet.
        </Typography>
      </Box>

      <Grid container spacing={2.0} sx={{ mb: 2.5 }}>
        {statCards.map((card) => (
          <Grid key={card.title} size={{ xs: 12, md: 6, lg: 3 }}>
            <StatCard {...card} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2.0} sx={{ mb: 2.5 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <BookingTable rows={bookings} />
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <EarningsChartCard data={monthlyEarnings} />
        </Grid>
      </Grid>

      <Box aria-label="Fleet status">
        <SectionHeader title="Fleet Status" actionLabel="View All Vehicles" />
        <Grid container spacing={2.0} sx={{ mt: 0.5 }}>
          {fleetVehicles.map((vehicle) => (
            <Grid key={vehicle.name} size={{ xs: 12, md: 6, lg: 4 }}>
              <VehicleCard vehicle={vehicle} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  )
}

