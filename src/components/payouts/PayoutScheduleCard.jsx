import { ScheduleOutlined } from '@mui/icons-material'
import { Box, Card, Typography } from '@mui/material'

export function PayoutScheduleCard({ schedule }) {
  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: '#282828',
        backgroundColor: '#282828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
      }}
    >
      <Box sx={{ px: 2.5, pt: 2, pb: 1.25 }}>
        <Typography sx={{ fontWeight: 900, fontSize: 15, color: '#fff' }}>Payout Schedule</Typography>
      </Box>

      <Box sx={{ px: 2.5, pb: 2.2 }}>
        <Box
          sx={{
            borderRadius: 2,
            border: '1px solid rgba(255,255,255,0.06)',
            bgcolor: 'rgba(0,0,0,0.18)',
            p: 1.8,
            display: 'flex',
            gap: 1.4,
            alignItems: 'center',
          }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 999,
              bgcolor: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(255,255,255,0.9)',
            }}
          >
            <ScheduleOutlined sx={{ fontSize: 22 }} />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 900, color: '#fff', fontSize: 14, lineHeight: 1.2 }}>{schedule?.title}</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, fontWeight: 600 }}>
              {schedule?.description}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Card>
  )
}

