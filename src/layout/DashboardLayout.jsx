import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { Box, Drawer } from '@mui/material'
import { DashboardSidebar } from '../components/dashboard/DashboardSidebar'
import { DashboardTopbar } from '../components/dashboard/DashboardTopbar'

export function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <Box sx={{ minHeight: '100dvh', bgcolor: 'background.default' }}>
      <Box
        component="a"
        href="#main"
        sx={{
          position: 'absolute',
          left: -9999,
          '&:focus': { left: 12, top: 12, zIndex: 2000, bgcolor: 'background.paper', p: 1, borderRadius: 1 },
        }}
      >
        Skip to content
      </Box>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { width: 240, boxSizing: 'border-box' },
        }}
      >
        <DashboardSidebar onNavigate={() => setMobileOpen(false)} />
      </Drawer>

      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: 'none', lg: 'block' },
          '& .MuiDrawer-paper': { width: 240, boxSizing: 'border-box', border: 0 },
        }}
      >
        <DashboardSidebar />
      </Drawer>

      <Box sx={{ minHeight: '100dvh', ml: { lg: '240px' }, display: 'flex', flexDirection: 'column' }}>
        <DashboardTopbar onOpenSidebar={() => setMobileOpen(true)} />
        <Box component="main" id="main" sx={{ px: { xs: 2, md: 3 }, py: { xs: 2, md: 3 }, flex: 1 }}>
          <Box sx={{ width: '100%', maxWidth: 1360, mx: 'auto' }}>
            <Outlet />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

