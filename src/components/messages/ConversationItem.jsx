import { Box, Typography } from '@mui/material'

export function ConversationItem({ conversation, selected, onClick }) {
  return (
    <Box
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClick()
      }}
      sx={{
        cursor: 'pointer',
        borderRadius: 2,
        px: 1.5,
        py: 1.2,
        border: '1px solid rgba(255,255,255,0.08)',
        bgcolor: selected ? 'rgba(59,130,246,0.18)' : 'rgba(255,255,255,0.02)',
        boxShadow: selected ? 'inset 0 0 0 1px rgba(96,165,250,0.22)' : 'none',
        transition: 'background-color 0.15s',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
        <Box sx={{ position: 'relative', width: 40, height: 40 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              bgcolor: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography sx={{ fontSize: 13, fontWeight: 900, color: 'rgba(255,255,255,0.92)' }}>
              {conversation.initials}
            </Typography>
          </Box>
          {selected && conversation.unread ? (
            <Box
              sx={{
                position: 'absolute',
                top: -1,
                right: -1,
                width: 9,
                height: 9,
                borderRadius: 999,
                bgcolor: '#fff',
                boxShadow: '0 0 0 2px rgba(59,130,246,0.45)',
              }}
            />
          ) : null}
        </Box>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: 14, lineHeight: 1.2 }}>
            {conversation.name}
          </Typography>
          <Typography
            sx={{
              mt: 0.4,
              color: 'rgba(226,232,240,0.72)',
              fontSize: 12,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              lineHeight: 1.2,
            }}
          >
            {conversation.preview}
          </Typography>
        </Box>

        <Typography sx={{ ml: 1, color: 'rgba(148,163,184,0.85)', fontSize: 11, fontWeight: 700 }}>
          {conversation.time}
        </Typography>
      </Box>
    </Box>
  )
}

