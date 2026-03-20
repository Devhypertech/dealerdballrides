import { Card, Grid, Typography } from '@mui/material'
import { bookingSummaryCards } from '../../data/bookings'

export function BookingSummaryCards() {
  return (
    <Grid container spacing={2} sx={{ mb: 2.5 }}>
      {bookingSummaryCards.map((card) => (
        <Grid key={card.key} size={{ xs: 12, sm: 6, md: 3 }}>
          <Card
            elevation={0}
            sx={{
              height: '100%',
              bgcolor: '#282828',
              backgroundColor: '#282828',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 2,
              px: 2,
              py: 1.75,
              boxShadow: 'none',
            }}
          >
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: 'block', fontWeight: 600, fontSize: 11, letterSpacing: 0.2, textTransform: 'uppercase' }}
            >
              {card.title}
            </Typography>
            <Typography sx={{ mt: 1, fontSize: 22, fontWeight: 700, lineHeight: 1.15, color: '#fff' }}>
              {card.value}
            </Typography>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}
