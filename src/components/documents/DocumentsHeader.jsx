import { Box, Typography } from '@mui/material'

export function DocumentsHeader() {
  return (
    <Box sx={{ mb: 2.5 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: 22, sm: 26 }, letterSpacing: -0.5 }}>
        Documents &amp; Verification
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
        Upload and manage your verification documents
      </Typography>
    </Box>
  )
}

