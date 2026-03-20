import { Box, Card, Divider, Stack, Typography } from '@mui/material'
import { upcomingBookingsPanel } from '../../data/availabilityCalendar'
import { BookingStatusBadge } from './BookingStatusBadge'

export function UpcomingBookingsPanel() {
  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: '#282828',
        backgroundColor: '#282828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        p: 2,
        boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
        height: '100%',
      }}
    >
      <Typography sx={{ fontWeight: 700, fontSize: 15, color: '#fff', mb: 1.75 }}>
        Upcoming Bookings
      </Typography>
      <Stack divider={<Divider flexItem sx={{ borderColor: 'rgba(255,255,255,0.06)' }} />} spacing={1.5}>
        {upcomingBookingsPanel.map((b) => (
          <Box key={b.id}>
            <Typography sx={{ fontWeight: 700, fontSize: 13, color: '#fff', lineHeight: 1.3 }}>
              {b.vehicle}
            </Typography>
            <Typography variant="caption" sx={{ display: 'block', mt: 0.4, color: 'rgba(255,255,255,0.5)', fontSize: 11, fontWeight: 500 }}>
              {b.dates}
            </Typography>
            <Box sx={{ mt: 1 }}>
              <BookingStatusBadge status={b.status} />
            </Box>
          </Box>
        ))}
      </Stack>
    </Card>
  )
}
