import { Box } from '@mui/material'
import { AvailabilityCalendarCard } from '../components/availability/AvailabilityCalendarCard'
import { AvailabilityHeader } from '../components/availability/AvailabilityHeader'
import { UpcomingBookingsPanel } from '../components/availability/UpcomingBookingsPanel'

export function AvailabilityCalendarPage() {
  return (
    <Box>
      <AvailabilityHeader />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: '1fr',
            lg: 'minmax(0, 2.2fr) minmax(260px, 1fr)',
          },
          gap: 2.5,
          alignItems: 'start',
        }}
      >
        <AvailabilityCalendarCard />
        <UpcomingBookingsPanel />
      </Box>

      <Box
        sx={{
          mt: 2.5,
          height: 44,
          borderRadius: 2,
          bgcolor: '#242424',
          border: '1px solid rgba(255,255,255,0.06)',
          background: 'linear-gradient(180deg, rgba(40,40,40,0.95) 0%, rgba(28,28,28,0.98) 100%)',
        }}
      />
    </Box>
  )
}
