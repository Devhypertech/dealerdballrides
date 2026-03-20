import { Box, Typography } from '@mui/material'

export function SettingsHeader() {
  return (
    <Box sx={{ mb: 2.5 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: 22, sm: 26 }, letterSpacing: -0.5 }}>
        Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
        Manage your account settings and preferences
      </Typography>
    </Box>
  )
}

