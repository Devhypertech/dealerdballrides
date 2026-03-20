import { Box, Card, CardContent, Stack, Typography } from '@mui/material'

export function SettingsSectionCard({ title, subtitle, action, children }) {
  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: '#282828',
        backgroundColor: '#282828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        boxShadow: '0 8px 24px rgba(0,0,0,0.10)',
      }}
    >
      <CardContent sx={{ p: 2.2 }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={2}>
          <Box>
            <Typography sx={{ fontWeight: 900, fontSize: 16, color: '#fff' }}>{title}</Typography>
            {subtitle ? (
              <Typography sx={{ mt: 0.5, color: 'rgba(148,163,184,0.85)', fontSize: 13, fontWeight: 600, lineHeight: 1.35 }}>
                {subtitle}
              </Typography>
            ) : null}
          </Box>
        </Stack>

        <Box sx={{ mt: 1.5 }}>{children}</Box>

        {action ? (
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1.75 }}>
            {action}
          </Box>
        ) : null}
      </CardContent>
    </Card>
  )
}

