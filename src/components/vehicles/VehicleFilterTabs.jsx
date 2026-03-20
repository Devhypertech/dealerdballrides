import { Box, Stack, Typography } from '@mui/material'
import { vehicleFilterTabs } from '../../data/myVehicles'

export function VehicleFilterTabs({ activeKey, onChange }) {
  return (
    <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 3 }}>
      {vehicleFilterTabs.map((tab) => {
        const selected = activeKey === tab.key
        return (
          <Box
            key={tab.key}
            component="button"
            type="button"
            onClick={() => onChange(tab.key)}
            sx={{
              appearance: 'none',
              border: '1px solid',
              borderColor: selected ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.06)',
              bgcolor: selected ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.25)',
              color: selected ? '#fff' : 'rgba(255,255,255,0.7)',
              borderRadius: 999,
              px: 1.75,
              py: 0.65,
              cursor: 'pointer',
              transition: 'background-color 0.15s, border-color 0.15s',
              '&:hover': {
                bgcolor: selected ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.06)',
              },
            }}
          >
            <Typography component="span" variant="caption" sx={{ fontWeight: selected ? 600 : 500, fontSize: 12 }}>
              {tab.label}{' '}
              <Typography component="span" variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                ({tab.count})
              </Typography>
            </Typography>
          </Box>
        )
      })}
    </Stack>
  )
}
