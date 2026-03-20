import { Add } from '@mui/icons-material'
import { Box, Button, Stack, Typography } from '@mui/material'

export function VehiclesHeader({ onAddVehicle }) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      alignItems={{ xs: 'flex-start', sm: 'flex-start' }}
      justifyContent="space-between"
      spacing={2}
      sx={{ mb: 2.5 }}
    >
      <Box>
        <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: 22, sm: 26 }, letterSpacing: -0.5 }}>
          My Vehicles
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
          Manage your vehicle fleet
        </Typography>
      </Box>
      <Button
        variant="contained"
        startIcon={<Add sx={{ fontSize: 20 }} />}
        onClick={onAddVehicle}
        sx={{
          alignSelf: { xs: 'stretch', sm: 'center' },
          bgcolor: '#ffffff',
          color: '#1c1c1c',
          textTransform: 'none',
          fontWeight: 600,
          px: 2,
          py: 1,
          borderRadius: 2,
          boxShadow: 'none',
          '&:hover': { bgcolor: '#f0f0f0', boxShadow: 'none' },
        }}
      >
        Add New Vehicle
      </Button>
    </Stack>
  )
}
