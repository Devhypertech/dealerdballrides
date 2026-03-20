import { Box, IconButton, InputAdornment, TextField } from '@mui/material'
import { AttachFileRounded, SendRounded } from '@mui/icons-material'

export function MessageComposer({ initials }) {
  return (
    <Box
      sx={{
        borderRadius: 2.5,
        bgcolor: '#323232',
        border: '1px solid rgba(255,255,255,0.08)',
        px: 1,
        py: 1,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Box
          sx={{
            width: 34,
            height: 34,
            borderRadius: 999,
            bgcolor: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'rgba(255,255,255,0.92)',
            flex: '0 0 auto',
          }}
        >
          <Box component="span" sx={{ fontSize: 12, fontWeight: 900, lineHeight: 1 }}>
            {initials}
          </Box>
        </Box>

        <IconButton
          size="small"
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            color: 'rgba(255,255,255,0.85)',
            bgcolor: 'rgba(0,0,0,0.2)',
            border: '1px solid rgba(255,255,255,0.08)',
            '&:hover': { bgcolor: 'rgba(255,255,255,0.06)' },
          }}
        >
          <AttachFileRounded fontSize="small" />
        </IconButton>

        <TextField
          fullWidth
          placeholder="Type your message..."
          size="small"
          variant="standard"
          InputProps={{
            disableUnderline: true,
            sx: { color: 'rgba(255,255,255,0.95)' },
          }}
        />

        <IconButton
          size="small"
          sx={{
            width: 42,
            height: 42,
            borderRadius: 2.2,
            bgcolor: '#ffffff',
            color: '#1c1c1c',
            '&:hover': { bgcolor: '#f0f0f0' },
          }}
          aria-label="Send message"
        >
          <SendRounded fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  )
}

