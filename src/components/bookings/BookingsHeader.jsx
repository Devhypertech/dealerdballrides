import { FileDownloadOutlined, FilterList } from '@mui/icons-material'
import { Box, Button, Stack, Typography } from '@mui/material'

const actionBtnSx = {
  bgcolor: '#ffffff',
  color: '#1c1c1c',
  textTransform: 'none',
  fontWeight: 600,
  fontSize: 13,
  px: 1.75,
  py: 0.65,
  minHeight: 34,
  borderRadius: 2,
  boxShadow: 'none',
  '&:hover': { bgcolor: '#f0f0f0', boxShadow: 'none' },
}

export function BookingsHeader({ onFilter, onExport }) {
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
          Bookings
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
          Manage all your vehicle bookings
        </Typography>
      </Box>
      <Stack direction="row" spacing={1} sx={{ alignSelf: { xs: 'stretch', sm: 'center' } }}>
        <Button
          variant="contained"
          startIcon={<FilterList sx={{ fontSize: 18 }} />}
          onClick={onFilter}
          sx={{ ...actionBtnSx, flex: { xs: 1, sm: 'unset' } }}
        >
          Filter
        </Button>
        <Button
          variant="contained"
          startIcon={<FileDownloadOutlined sx={{ fontSize: 18 }} />}
          onClick={onExport}
          sx={{ ...actionBtnSx, flex: { xs: 1, sm: 'unset' } }}
        >
          Export
        </Button>
      </Stack>
    </Stack>
  )
}
