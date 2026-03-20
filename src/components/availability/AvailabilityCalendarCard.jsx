import { ChevronLeft, ChevronRight } from '@mui/icons-material'
import { Box, Card, IconButton, Stack, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { buildMonthGrid, formatMonthYear, getDayStatus, weekdayLabels } from '../../data/availabilityCalendar'
import { CalendarDayTile } from './CalendarDayTile'

export function AvailabilityCalendarCard() {
  const initial = { year: 2026, month: 2 }
  const [view, setView] = useState(initial)

  const cells = useMemo(() => buildMonthGrid(view.year, view.month), [view.year, view.month])
  const label = formatMonthYear(view.year, view.month)

  const shiftMonth = (delta) => {
    setView((v) => {
      const d = new Date(v.year, v.month + delta, 1)
      return { year: d.getFullYear(), month: d.getMonth() }
    })
  }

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
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
        <Typography sx={{ fontWeight: 700, fontSize: 17, color: '#fff', letterSpacing: -0.2 }}>
          {label}
        </Typography>
        <Stack direction="row" spacing={0.75}>
          <IconButton
            size="small"
            onClick={() => shiftMonth(-1)}
            aria-label="Previous month"
            sx={{
              width: 34,
              height: 34,
              borderRadius: 1.5,
              bgcolor: 'rgba(0,0,0,0.35)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.85)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.08)' },
            }}
          >
            <ChevronLeft sx={{ fontSize: 20 }} />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => shiftMonth(1)}
            aria-label="Next month"
            sx={{
              width: 34,
              height: 34,
              borderRadius: 1.5,
              bgcolor: 'rgba(0,0,0,0.35)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.85)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.08)' },
            }}
          >
            <ChevronRight sx={{ fontSize: 20 }} />
          </IconButton>
        </Stack>
      </Stack>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: { xs: 0.6, sm: 0.85 },
          mb: 1,
        }}
      >
        {weekdayLabels.map((w) => (
          <Typography
            key={w}
            textAlign="center"
            sx={{
              fontSize: 11,
              fontWeight: 700,
              color: 'rgba(255,255,255,0.45)',
              py: 0.5,
              letterSpacing: 0.2,
            }}
          >
            {w}
          </Typography>
        ))}
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: { xs: 0.6, sm: 0.85 },
        }}
      >
        {cells.map((day, idx) => (
          <CalendarDayTile
            key={idx}
            day={day}
            status={day != null ? getDayStatus(view.year, view.month, day) : null}
            dense={false}
          />
        ))}
      </Box>
    </Card>
  )
}
