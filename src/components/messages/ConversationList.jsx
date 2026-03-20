import { Box, TextField, Typography, InputAdornment } from '@mui/material'
import { SearchRounded } from '@mui/icons-material'
import { ConversationItem } from './ConversationItem'

export function ConversationList({ conversations, activeId, onSelect }) {
  return (
    <Box
      sx={{
        width: '100%',
        bgcolor: '#282828',
        borderRadius: 2,
        border: '1px solid rgba(255,255,255,0.08)',
        p: 2,
        height: '100%',
      }}
    >
      <TextField
        size="small"
        fullWidth
        placeholder="Search conversations..."
        sx={{
          mb: 2,
          '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: '#323232' },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchRounded fontSize="small" />
            </InputAdornment>
          ),
        }}
      />

      <Box sx={{ overflow: 'auto', maxHeight: 540 }}>
        {conversations.map((c) => (
          <Box key={c.id} sx={{ mb: 1.1 }}>
            <ConversationItem conversation={c} selected={c.id === activeId} onClick={() => onSelect(c.id)} />
          </Box>
        ))}
      </Box>

      <Typography sx={{ mt: 1.5, color: 'rgba(255,255,255,0.45)', fontSize: 11, fontWeight: 700 }}>
        Recent activity
      </Typography>
    </Box>
  )
}

