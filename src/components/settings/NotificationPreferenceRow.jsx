import { Box, Stack, Typography, Switch } from '@mui/material'

export function NotificationPreferenceRow({ title, description, checked, onChange }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 2,
        py: 1.05,
        borderTop: '1px solid rgba(255,255,255,0.06)',
        '&:first-of-type': { borderTop: 'none' },
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography sx={{ fontWeight: 900, color: '#fff', fontSize: 13, lineHeight: 1.2 }}>{title}</Typography>
        <Typography sx={{ mt: 0.55, color: 'rgba(148,163,184,0.85)', fontSize: 12.5, fontWeight: 600, lineHeight: 1.35 }}>
          {description}
        </Typography>
      </Box>

      <Switch
        checked={checked}
        onChange={onChange}
        size="small"
        sx={{
          '& .MuiSwitch-switchBase.Mui-checked': { color: '#22c55e' },
          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: 'rgba(34,197,94,0.45)' },
          '& .MuiSwitch-track': { bgcolor: 'rgba(148,163,184,0.20)' },
          '& .MuiSwitch-thumb': { boxShadow: '0 0 0 0 rgba(0,0,0,0.0)' },
        }}
      />
    </Box>
  )
}

