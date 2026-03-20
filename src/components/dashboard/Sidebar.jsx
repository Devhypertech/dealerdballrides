import { NavLink } from 'react-router-dom'
import {
  BadgeRounded,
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
import { Box, Button, Stack, Typography } from '@mui/material'
import { sidebarItems } from '../../data/dashboardOverview'
import { cn } from '../../utils/cn'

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

export function Sidebar({ onNavigate = () => {} }) {
  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#0b1220' }}>
      <Box sx={{ borderBottom: '1px solid rgba(148,163,184,0.2)', px: 2.5, py: 2.5 }}>
        <Typography variant="subtitle1" sx={{ letterSpacing: 2, fontWeight: 700 }}>
          ALL-STAR RIDES
        </Typography>
      </Box>

      <Stack component="nav" spacing={0.75} sx={{ flex: 1, px: 1.5, py: 2 }}>
        {sidebarItems.map((item) => {
          const Icon = iconMap[item.icon] ?? DashboardRounded
          return (
            <NavLink
              key={item.label}
              to={item.path}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                  isActive
                    ? 'bg-slate-800 text-white shadow-[inset_0_0_0_1px_rgba(148,163,184,0.18)]'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200',
                )
              }
            >
              <Icon sx={{ fontSize: 18 }} />
              <span className="truncate">{item.label}</span>
            </NavLink>
          )
        })}
      </Stack>

      <Box sx={{ borderTop: '1px solid rgba(148,163,184,0.2)', p: 1.5 }}>
        <Button
          fullWidth
          startIcon={<LogoutRounded />}
          variant="text"
          sx={{
            justifyContent: 'flex-start',
            color: 'rgba(148,163,184,0.9)',
            textTransform: 'none',
            borderRadius: 2,
            py: 1,
            px: 1.25,
          }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  )
}

