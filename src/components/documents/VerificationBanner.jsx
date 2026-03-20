import { Box, Card, Stack, Typography } from '@mui/material'
import { CheckCircleOutlineRounded } from '@mui/icons-material'
import { verificationBanner } from '../../data/documentsVerification'

export function VerificationBannerCard() {
  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: '#282828',
        backgroundColor: '#282828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        p: 2.5,
        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
      }}
    >
      <Stack direction="row" spacing={2} alignItems="center">
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 2,
            bgcolor: 'rgba(34,197,94,0.14)',
            border: '1px solid rgba(34,197,94,0.34)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#4ade80',
            flex: '0 0 auto',
          }}
        >
          <CheckCircleOutlineRounded sx={{ fontSize: 26 }} />
        </Box>

        <Box>
          <Typography sx={{ fontWeight: 900, fontSize: 16, color: '#fff' }}>{verificationBanner.title}</Typography>
          <Typography sx={{ mt: 0.5, color: 'rgba(148,163,184,0.9)', fontSize: 13, fontWeight: 600, lineHeight: 1.35 }}>
            {verificationBanner.subtitle}
          </Typography>
        </Box>
      </Stack>
    </Card>
  )
}

