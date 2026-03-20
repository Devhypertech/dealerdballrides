import { Box, Button, Stack, Typography } from '@mui/material'
import { WarningAmberRounded } from '@mui/icons-material'
import { SettingsSectionCard } from './SettingsSectionCard'

export function DangerZoneCard() {
  return (
    <SettingsSectionCard
      title="Danger Zone"
      subtitle="Irreversible account actions"
    >
      <Box
        sx={{
          borderRadius: 2.2,
          border: '1px solid rgba(245,158,11,0.22)',
          bgcolor: 'rgba(245,158,11,0.05)',
          p: 1.8,
        }}
      >
        <Stack direction="row" spacing={2} alignItems="flex-start">
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 1.8,
              bgcolor: 'rgba(245,158,11,0.12)',
              border: '1px solid rgba(245,158,11,0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#f59e0b',
              flex: '0 0 auto',
            }}
          >
            <WarningAmberRounded sx={{ fontSize: 20 }} />
          </Box>

          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontWeight: 900, fontSize: 14.5, color: '#fff' }}>Delete Account</Typography>
            <Typography sx={{ mt: 0.6, color: 'rgba(148,163,184,0.9)', fontSize: 13, fontWeight: 600, lineHeight: 1.45 }}>
              Once you delete your account, there is no going back. All your vehicles, bookings, and data will be permanently deleted.
            </Typography>

            <Box sx={{ mt: 1.6, display: 'flex', justifyContent: 'flex-start' }}>
              <Button
                variant="contained"
                sx={{
                  bgcolor: 'rgba(239,68,68,0.16)',
                  color: '#f87171',
                  textTransform: 'none',
                  fontWeight: 900,
                  fontSize: 13,
                  px: 2.2,
                  py: 0.75,
                  borderRadius: 2,
                  boxShadow: 'none',
                  border: '1px solid rgba(239,68,68,0.28)',
                  '&:hover': { bgcolor: 'rgba(239,68,68,0.24)', boxShadow: 'none' },
                }}
              >
                Delete My Account
              </Button>
            </Box>
          </Box>
        </Stack>
      </Box>
    </SettingsSectionCard>
  )
}

