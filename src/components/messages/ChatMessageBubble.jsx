import { Box, Typography } from '@mui/material'

export function ChatMessageBubble({ direction, text, time }) {
  const isOutgoing = direction === 'outgoing'

  return (
    <Box sx={{ display: 'flex', justifyContent: isOutgoing ? 'flex-end' : 'flex-start' }}>
      <Box
        sx={{
          maxWidth: 520,
          px: 1.6,
          py: 1,
          borderRadius: 2.5,
          bgcolor: isOutgoing ? 'rgba(0,0,0,0.35)' : 'rgba(148,163,184,0.18)',
          border: isOutgoing ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <Typography sx={{ color: isOutgoing ? '#fff' : 'rgba(255,255,255,0.92)', fontSize: 13, fontWeight: 600, lineHeight: 1.35 }}>
          {text}
        </Typography>
        <Typography
          sx={{
            mt: 0.5,
            fontSize: 11,
            color: isOutgoing ? 'rgba(255,255,255,0.72)' : 'rgba(226,232,240,0.7)',
            fontWeight: 600,
          }}
        >
          {time}
        </Typography>
      </Box>
    </Box>
  )
}

