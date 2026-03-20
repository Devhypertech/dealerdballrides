import { Box, Card, CardContent, Typography } from '@mui/material'
import { importantInfoBullets } from '../../data/documentsVerification'

export function ImportantInfoCard() {
  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: '#282828',
        backgroundColor: '#282828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Typography sx={{ fontWeight: 900, fontSize: 16, color: '#fff' }}>Important Information</Typography>

        <Box sx={{ mt: 2 }}>
          {importantInfoBullets.map((line, idx) => (
            <Typography key={idx} sx={{ color: 'rgba(148,163,184,0.9)', fontSize: 13, fontWeight: 600, mb: 1.2 }}>
              - {line}
            </Typography>
          ))}
        </Box>
      </CardContent>
    </Card>
  )
}

