import { AccountBalanceOutlined } from '@mui/icons-material'
import { Box, Button, Card, Stack, Typography } from '@mui/material'

export function PayoutMethodCard({ method }) {
  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: '#282828',
        backgroundColor: '#282828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
      }}
    >
      <Box sx={{ px: 2.5, pt: 2, pb: 1.25 }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={2}>
          <Box>
            <Typography sx={{ fontWeight: 900, fontSize: 15, color: '#fff' }}>Payout Method</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, fontWeight: 500 }}>
              {method?.subtitle ?? 'Your primary payout account'}
            </Typography>
          </Box>
          <Button
            variant="text"
            sx={{
              color: 'rgba(255,255,255,0.85)',
              textTransform: 'none',
              fontWeight: 700,
              fontSize: 13,
              px: 0,
              minWidth: 'auto',
            }}
          >
            Edit
          </Button>
        </Stack>
      </Box>

      <Box sx={{ px: 2.5, pb: 2.2 }}>
        <Box
          sx={{
            borderRadius: 2,
            border: '1px solid rgba(255,255,255,0.06)',
            bgcolor: 'rgba(0,0,0,0.18)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.03)',
            p: 1.75,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 2,
                bgcolor: 'rgba(15,23,42,0.6)',
                border: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'rgba(255,255,255,0.85)',
              }}
            >
              <AccountBalanceOutlined sx={{ fontSize: 22 }} />
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 900, fontSize: 14, color: '#fff', lineHeight: 1.2 }}>
                {method?.bankName}
              </Typography>
              <Typography sx={{ mt: 0.5, color: 'rgba(255,255,255,0.55)', fontWeight: 600, fontSize: 12 }}>
                {method?.accountSubtext}
              </Typography>
            </Box>
          </Box>

          <Box
            component="span"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              px: 1,
              py: 0.45,
              borderRadius: 999,
              bgcolor: 'rgba(34, 197, 94, 0.18)',
              color: '#4ade80',
              border: '1px solid rgba(34, 197, 94, 0.35)',
              fontWeight: 800,
              fontSize: 12,
              whiteSpace: 'nowrap',
            }}
          >
            Active
          </Box>
        </Box>
      </Box>
    </Card>
  )
}

