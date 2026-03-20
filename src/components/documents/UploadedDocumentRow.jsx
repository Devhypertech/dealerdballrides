import { Box, IconButton, Stack, Typography } from '@mui/material'
import { DownloadOutlined, InsertDriveFileOutlined } from '@mui/icons-material'
import { DocumentStatusBadge } from './DocumentStatusBadge'

export function UploadedDocumentRow({ doc }) {
  return (
    <Box
      sx={{
        borderRadius: 2,
        border: '1px solid rgba(255,255,255,0.06)',
        bgcolor: 'rgba(0,0,0,0.18)',
        p: 1.5,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ minWidth: 0 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 1.8,
            bgcolor: 'rgba(15,23,42,0.35)',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'rgba(255,255,255,0.85)',
            flex: '0 0 auto',
          }}
        >
          <InsertDriveFileOutlined sx={{ fontSize: 20 }} />
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ fontWeight: 900, fontSize: 14, color: '#fff', lineHeight: 1.2 }}>
            {doc.title}
          </Typography>
          <Typography sx={{ mt: 0.45, fontSize: 12, color: 'rgba(148,163,184,0.75)', fontWeight: 600, lineHeight: 1.25 }}>
            {doc.meta}
          </Typography>
        </Box>
      </Stack>

      <Stack direction="row" alignItems="center" spacing={1.25} sx={{ flex: '0 0 auto' }}>
        <DocumentStatusBadge status={doc.status} />

        <IconButton
          size="small"
          aria-label={`Download ${doc.title}`}
          sx={{
            width: 36,
            height: 36,
            borderRadius: 1.5,
            bgcolor: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: 'rgba(255,255,255,0.70)',
            '&:hover': { bgcolor: 'rgba(255,255,255,0.07)', color: '#fff' },
          }}
        >
          <DownloadOutlined sx={{ fontSize: 18 }} />
        </IconButton>
      </Stack>
    </Box>
  )
}

