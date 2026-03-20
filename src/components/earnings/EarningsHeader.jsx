import { FileDownloadOutlined } from '@mui/icons-material'
import { Box, Button, Stack, Typography } from '@mui/material'

export function EarningsHeader({ onDownload }) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      alignItems={{ xs: 'flex-start', sm: 'center' }}
      justifyContent="space-between"
      spacing={2}
      sx={{ mb: 2.5 }}
    >
      <Box>
        <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: 22, sm: 26 }, letterSpacing: -0.5 }}>
          Earnings
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
          Track your revenue and financial performance
        </Typography>
      </Box>

      <Button
        variant="contained"
        startIcon={<FileDownloadOutlined sx={{ fontSize: 18 }} />}
        onClick={onDownload}
        sx={{
          bgcolor: '#ffffff',
          color: '#1c1c1c',
          textTransform: 'none',
          fontWeight: 600,
          fontSize: 13,
          px: 2,
          py: 0.75,
          borderRadius: 2,
          boxShadow: 'none',
          '&:hover': { bgcolor: '#f0f0f0', boxShadow: 'none' },
          minHeight: 36,
        }}
      >
        Download Report
      </Button>
    </Stack>
  )
}

