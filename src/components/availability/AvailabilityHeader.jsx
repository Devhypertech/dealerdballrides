import { Box, Typography } from '@mui/material'
import { CalendarLegend } from './CalendarLegend'

export function AvailabilityHeader() {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: 22, sm: 26 }, letterSpacing: -0.5 }}>
        Availability Calendar
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
        Manage vehicle availability and block dates
      </Typography>
      <CalendarLegend sx={{ mt: 1.75 }} />
    </Box>
  )
}
