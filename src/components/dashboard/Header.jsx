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

export function Header({ onOpenSidebar = () => {} }) {
  return (
    <Box
      component="header"
      sx={{
        px: { xs: 2, md: 3 },
        py: 2,
        borderBottom: '1px solid rgba(148,163,184,0.15)',
        bgcolor: 'rgba(14, 23, 38, 0.75)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ flex: 1 }}>
          <IconButton
            onClick={onOpenSidebar}
            sx={{ display: { xs: 'inline-flex', lg: 'none' }, color: 'text.primary' }}
            aria-label="open sidebar"
          >
            <MenuRounded />
          </IconButton>
          <TextField
            size="small"
            placeholder="Search cars, bookings, users..."
            sx={{
              width: '100%',
              maxWidth: 440,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2.5,
                bgcolor: '#111b2d',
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

        <Stack direction="row" spacing={1.25} alignItems="center">
          <HeaderIcon badge={3} icon={<NotificationsNoneRounded fontSize="small" />} />
          <HeaderIcon badge={2} icon={<MailOutlineRounded fontSize="small" />} />

          <Stack
            direction="row"
            spacing={1.25}
            alignItems="center"
            sx={{
              px: 1.25,
              py: 0.75,
              borderRadius: 2.5,
              border: '1px solid rgba(148,163,184,0.2)',
              bgcolor: '#111b2d',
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

function HeaderIcon({ icon, badge }) {
  return (
    <Badge badgeContent={badge} color="error" overlap="circular">
      <IconButton
        sx={{
          color: 'text.primary',
          border: '1px solid rgba(148,163,184,0.2)',
          borderRadius: 2.5,
          bgcolor: '#111b2d',
        }}
      >
        {icon}
      </IconButton>
    </Badge>
  )
}

