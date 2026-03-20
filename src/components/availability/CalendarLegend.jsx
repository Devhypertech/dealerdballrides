import { Box, Stack, Typography } from '@mui/material'
import { calendarLegendItems } from '../../data/availabilityCalendar'

export function CalendarLegend({ sx }) {
  return (
    <Stack direction="row" flexWrap="wrap" gap={2} sx={sx}>
      {calendarLegendItems.map((item) => (
        <Stack key={item.key} direction="row" alignItems="center" spacing={1}>
          <Box
            sx={{
              width: 10,
              height: 10,
              borderRadius: 1,
              bgcolor: item.color,
              opacity: 0.85,
              boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.12)`,
            }}
          />
          <Typography variant="caption" sx={{ fontWeight: 600, color: 'rgba(255,255,255,0.65)', fontSize: 11 }}>
            {item.label}
          </Typography>
        </Stack>
      ))}
    </Stack>
  )
}
