import { CalendarMonthOutlined, DeleteOutline, EditOutlined } from '@mui/icons-material'
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  IconButton,
  Stack,
  Switch,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import { VehicleImageStatusBadge } from './VehicleImageStatusBadge'

export function MyVehicleCard({ vehicle }) {
  const [listed, setListed] = useState(true)

  return (
    <Card
      elevation={0}
      sx={{
        backgroundColor: '#282828',
        bgcolor: '#282828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        overflow: 'hidden',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
      }}
    >
      <Box sx={{ position: 'relative', width: '100%', pt: '56%', bgcolor: '#1c1c1c' }}>
        <Box
          component="img"
          src={vehicle.image}
          alt={vehicle.name}
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <VehicleImageStatusBadge status={vehicle.imageStatus} />
      </Box>

      <CardContent
        sx={{
          p: 2,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#282828',
          '&:last-child': { pb: 2 },
        }}
      >
        <Typography variant="subtitle1" fontWeight={700} sx={{ lineHeight: 1.25 }}>
          {vehicle.name}
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
          {vehicle.typeLine}
        </Typography>

        <Stack spacing={0.85} sx={{ mt: 1.5 }}>
          <SpecRow label="Transmission" value={vehicle.transmission} />
          <SpecRow label="Fuel" value={vehicle.fuel} />
          <SpecRow label="Seats" value={String(vehicle.seats)} />
        </Stack>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', my: 1.75 }} />

        <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={1}>
          <Box>
            <Typography sx={{ fontSize: 22, fontWeight: 800, lineHeight: 1.1 }}>
              {vehicle.price}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {vehicle.priceSuffix}
            </Typography>
          </Box>
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              {vehicle.availabilityLabel}
            </Typography>
            <Switch
              size="small"
              checked={listed}
              onChange={(e) => setListed(e.target.checked)}
              sx={{
                '& .MuiSwitch-switchBase.Mui-checked': { color: '#22c55e' },
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: 'rgba(34,197,94,0.45)' },
              }}
            />
          </Stack>
        </Stack>

        <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 'auto', pt: 2 }}>
          <Button
            size="small"
            variant="contained"
            startIcon={<EditOutlined sx={{ fontSize: 16 }} />}
            sx={{
              flex: 1,
              textTransform: 'none',
              fontWeight: 600,
              fontSize: 12,
              py: 0.75,
              bgcolor: 'rgba(255,255,255,0.92)',
              color: '#1c1c1c',
              boxShadow: 'none',
              '&:hover': { bgcolor: '#fff', boxShadow: 'none' },
            }}
          >
            Edit
          </Button>
          <Button
            size="small"
            variant="contained"
            startIcon={<CalendarMonthOutlined sx={{ fontSize: 16 }} />}
            sx={{
              flex: 1,
              textTransform: 'none',
              fontWeight: 600,
              fontSize: 12,
              py: 0.75,
              bgcolor: 'rgba(255,255,255,0.92)',
              color: '#1c1c1c',
              boxShadow: 'none',
              '&:hover': { bgcolor: '#fff', boxShadow: 'none' },
            }}
          >
            Bookings
          </Button>
          <IconButton
            size="small"
            aria-label="Delete vehicle"
            sx={{
              width: 36,
              height: 36,
              borderRadius: 1.5,
              bgcolor: 'rgba(239,68,68,0.15)',
              color: '#f87171',
              border: '1px solid rgba(239,68,68,0.35)',
              '&:hover': { bgcolor: 'rgba(239,68,68,0.28)' },
            }}
          >
            <DeleteOutline sx={{ fontSize: 18 }} />
          </IconButton>
        </Stack>
      </CardContent>
    </Card>
  )
}

function SpecRow({ label, value }) {
  return (
    <Stack direction="row" justifyContent="space-between" alignItems="baseline">
      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
        {label}:
      </Typography>
      <Typography variant="caption" sx={{ fontWeight: 500 }}>
        {value}
      </Typography>
    </Stack>
  )
}
