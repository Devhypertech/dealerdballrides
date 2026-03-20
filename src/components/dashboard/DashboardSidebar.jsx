import {
  CalendarMonthRounded,
  CalendarTodayRounded,
  ChatBubbleOutlineRounded,
  DashboardRounded,
  DescriptionRounded,
  DirectionsCarRounded,
  LogoutRounded,
  PaidRounded,
  ReviewsRounded,
  SettingsRounded,
  WalletRounded,
} from '@mui/icons-material'
import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'
import { sidebarItems } from '../../data/dashboardOverview'

const iconMap = {
  LayoutGrid: DashboardRounded,
  Car: DirectionsCarRounded,
  CalendarCheck2: CalendarTodayRounded,
  CalendarDays: CalendarMonthRounded,
  Wallet: WalletRounded,
  HandCoins: PaidRounded,
  MessageSquareText: ChatBubbleOutlineRounded,
  Star: ReviewsRounded,
  BadgeCheck: DescriptionRounded,
  Settings: SettingsRounded,
}

export function DashboardSidebar({ onNavigate }) {
  const location = useLocation()
  const navigate = useNavigate()

  const handleNav = (path) => {
    navigate(path)
    onNavigate?.()
  }

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#282828',
        borderRight: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <Box sx={{ px: 2.7, py: 2.7 }}>
        <Typography sx={{ fontWeight: 800, letterSpacing: 1.8, fontSize: 15, textTransform: 'uppercase' }}>
          ALL-STAR RIDES
        </Typography>
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />

      <List sx={{ px: 1.5, py: 1.35, flex: 1 }}>
        {sidebarItems.map((item) => {
          const Icon = iconMap[item.icon] ?? DashboardRounded
          const selected = location.pathname === item.path
          return (
            <ListItemButton
              key={item.label}
              selected={selected}
              onClick={() => handleNav(item.path)}
              sx={{
                mb: 0.6,
                borderRadius: 2,
                minHeight: 40,
                color: selected ? '#f8fafc' : 'rgba(148,163,184,0.95)',
                '& .MuiListItemIcon-root': { minWidth: 34, color: 'inherit' },
                '&.Mui-selected': {
                  bgcolor: 'rgba(59,130,246,0.2)',
                  boxShadow: 'inset 0 0 0 1px rgba(96,165,250,0.35)',
                },
                '&.Mui-selected:hover': {
                  bgcolor: 'rgba(59,130,246,0.24)',
                },
                '&:hover': {
                  bgcolor: 'rgba(148,163,184,0.09)',
                },
              }}
            >
              <ListItemIcon>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontSize: 14, fontWeight: selected ? 600 : 500 }}
              />
            </ListItemButton>
          )
        })}
      </List>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />
      <Box sx={{ p: 1.5 }}>
        <ListItemButton
          sx={{
            borderRadius: 2,
            minHeight: 42,
            color: 'rgba(148,163,184,0.95)',
            '& .MuiListItemIcon-root': { minWidth: 34, color: 'inherit' },
            '&:hover': { bgcolor: 'rgba(148,163,184,0.09)' },
          }}
        >
          <ListItemIcon>
            <LogoutRounded fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }} />
        </ListItemButton>
      </Box>
    </Box>
  )
}

