import {
  MailOutlineRounded,
  MenuRounded,
  NotificationsNoneRounded,
  SearchRounded,
} from '@mui/icons-material'
import {
  Avatar,
  Badge,
  Box,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material'

export function DashboardTopbar({ onOpenSidebar }) {
  return (
    <Box
      component="header"
      sx={{
        px: { xs: 2, md: 3 },
        py: 2,
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        bgcolor: '#282828',
      }}
    >
      <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
        <Stack direction="row" alignItems="center" spacing={1.25} sx={{ flex: 1 }}>
          <IconButton
            onClick={onOpenSidebar}
            sx={{
              display: { xs: 'inline-flex', lg: 'none' },
              border: '1px solid rgba(148,163,184,0.2)',
              borderRadius: 2,
              color: 'text.primary',
            }}
          >
            <MenuRounded fontSize="small" />
          </IconButton>

          <TextField
            size="small"
            fullWidth
            placeholder="Search cars, bookings, users..."
            sx={{
              maxWidth: 460,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2.5,
                bgcolor: '#323232',
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRounded fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
        </Stack>

        <Stack direction="row" spacing={1.2} alignItems="center">
          <TopbarIcon badge={3}>
            <NotificationsNoneRounded fontSize="small" />
          </TopbarIcon>
          <TopbarIcon badge={2}>
            <MailOutlineRounded fontSize="small" />
          </TopbarIcon>

          <Stack
            direction="row"
            spacing={1.2}
            alignItems="center"
            sx={{
              px: 1.25,
              py: 0.75,
              borderRadius: 2.5,
              border: '1px solid rgba(255,255,255,0.08)',
              bgcolor: '#323232',
            }}
          >
            <Avatar sx={{ width: 34, height: 34, bgcolor: 'primary.main', fontSize: 14 }}>JP</Avatar>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Typography variant="body2" fontWeight={600}>
                John Provider
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Fleet Manager
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </Stack>
    </Box>
  )
}

function TopbarIcon({ badge, children }) {
  return (
    <Badge badgeContent={badge} color="error" overlap="circular">
      <IconButton
        sx={{
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 2,
          bgcolor: '#323232',
          color: 'text.primary',
        }}
      >
        {children}
      </IconButton>
    </Badge>
  )
}

