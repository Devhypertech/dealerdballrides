import { useMemo, useState } from 'react'
import { Box } from '@mui/material'
import { MessagesHeader } from '../components/messages/MessagesHeader'
import { ConversationList } from '../components/messages/ConversationList'
import { ChatPanel } from '../components/messages/ChatPanel'
import { conversations } from '../data/messages'

export function MessagesPage() {
  const [activeId, setActiveId] = useState('john')

  const activeConversation = useMemo(() => {
    return conversations.find((c) => c.id === activeId) ?? conversations[0]
  }, [activeId])

  return (
    <Box>
      <MessagesHeader />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '320px 1fr' },
          gap: 2.5,
          alignItems: 'stretch',
        }}
      >
        <ConversationList conversations={conversations} activeId={activeId} onSelect={setActiveId} />
        <ChatPanel conversation={activeConversation} />
      </Box>
    </Box>
  )
}

