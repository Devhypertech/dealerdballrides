import { Box, Stack, Typography } from '@mui/material'
import { ChatMessageBubble } from './ChatMessageBubble'
import { MessageComposer } from './MessageComposer'

function AvatarCircle({ initials }) {
  return (
    <Box
      sx={{
        width: 40,
        height: 40,
        borderRadius: 999,
        bgcolor: 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Typography sx={{ fontWeight: 900, color: 'rgba(255,255,255,0.92)', fontSize: 14 }}>
        {initials}
      </Typography>
    </Box>
  )
}

export function ChatPanel({ conversation }) {
  return (
    <Box
      sx={{
        width: '100%',
        bgcolor: '#282828',
        borderRadius: 2,
        border: '1px solid rgba(255,255,255,0.08)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box sx={{ px: 2.5, pt: 2, pb: 1.5, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
          <Stack direction="row" alignItems="center" spacing={1.25}>
            <AvatarCircle initials={conversation.initials} />
            <Box>
              <Typography sx={{ fontWeight: 900, color: '#fff', fontSize: 16, lineHeight: 1.2 }}>
                {conversation.name}
              </Typography>
              <Typography sx={{ mt: 0.5, color: 'rgba(148,163,184,0.8)', fontSize: 12, fontWeight: 600 }}>
                {conversation.statusText}
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ px: 2.5, py: 2, flex: 1, overflow: 'auto' }}>
        <Stack spacing={1.5}>
          {conversation.messages.map((m) => (
            <ChatMessageBubble key={m.id} direction={m.direction} text={m.text} time={m.time} />
          ))}
        </Stack>
      </Box>

      <Box sx={{ px: 2.5, pb: 2, pt: 0 }}>
        <MessageComposer initials={conversation.initials} />
      </Box>
    </Box>
  )
}

