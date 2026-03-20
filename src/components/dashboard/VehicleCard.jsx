import { FavoriteBorderRounded, MoreHorizRounded } from '@mui/icons-material'
import { Box, Card, CardContent, CardMedia, IconButton, Stack, Typography } from '@mui/material'
import { StatusBadge } from './StatusBadge'

export function VehicleCard({ vehicle }) {
  const priceParts = String(vehicle.pricePerDay ?? '').split(' per day')
  const price = priceParts[0] ?? ''
  const suffix = priceParts.length > 1 ? 'per day' : ''

  return (
    <Card
      sx={{
        bgcolor: '#282828',
        borderRadius: 2,
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: 'none',
        overflow: 'hidden',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box sx={{ position: 'relative', width: '100%', height: 175 }}>
        {vehicle.image ? (
          <CardMedia
            component="img"
            image={vehicle.image}
            alt={vehicle.name}
            sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, rgba(71,85,105,0.55), rgba(15,23,42,0.85))',
            }}
          />
        )}

        <Box sx={{ position: 'absolute', top: 10, right: 10, zIndex: 1 }}>
          <StatusBadge status={vehicle.status} />
        </Box>
      </Box>

      <CardContent sx={{ p: 2, flex: 1, display: 'flex', flexDirection: 'column', '&:last-child': { pb: 2 } }}>
        <Typography variant="subtitle1" sx={{ lineHeight: 1.25, color: '#fff', fontWeight: 900 }}>
          {vehicle.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.45, fontWeight: 600 }}>
          {vehicle.type}
        </Typography>

        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 'auto', pt: 1.6 }}>
          <Box>
            <Typography sx={{ fontSize: 18, fontWeight: 900, color: '#fff', lineHeight: 1.1 }}>{price}</Typography>
            <Typography sx={{ mt: 0.3, color: 'rgba(148,163,184,0.85)', fontSize: 12.5, fontWeight: 700, letterSpacing: 0.1 }}>
              {suffix}
            </Typography>
          </Box>

          <Stack direction="row" spacing={0.85}>
            <IconButton
              size="small"
              sx={{
                width: 32,
                height: 32,
                borderRadius: 1.75,
                border: '1px solid rgba(148,163,184,0.2)',
                bgcolor: 'rgba(255,255,255,0.02)',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.04)' },
              }}
            >
              <FavoriteBorderRounded fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              sx={{
                width: 32,
                height: 32,
                borderRadius: 1.75,
                border: '1px solid rgba(148,163,184,0.2)',
                bgcolor: 'rgba(255,255,255,0.02)',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.04)' },
              }}
            >
              <MoreHorizRounded fontSize="small" />
            </IconButton>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  )
}

