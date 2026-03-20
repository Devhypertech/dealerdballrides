import { CloudUploadOutlined } from '@mui/icons-material'
import { Button, Card, CardContent, Stack, Typography } from '@mui/material'
import { uploadedDocuments } from '../../data/documentsVerification'
import { UploadedDocumentRow } from './UploadedDocumentRow'

export function UploadedDocumentsCard() {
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
        <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2} sx={{ mb: 2.25 }}>
          <Typography sx={{ fontWeight: 900, fontSize: 16, color: '#fff' }}>Uploaded Documents</Typography>
          <Button
            variant="contained"
            startIcon={<CloudUploadOutlined sx={{ fontSize: 18 }} />}
            sx={{
              bgcolor: '#ffffff',
              color: '#1c1c1c',
              textTransform: 'none',
              fontWeight: 700,
              fontSize: 13,
              px: 2,
              py: 0.7,
              borderRadius: 2,
              boxShadow: 'none',
              '&:hover': { bgcolor: '#f0f0f0', boxShadow: 'none' },
              minHeight: 34,
            }}
          >
            Upload Document
          </Button>
        </Stack>

        <Stack spacing={1.25}>
          {uploadedDocuments.map((doc) => (
            <UploadedDocumentRow key={doc.id} doc={doc} />
          ))}
        </Stack>
      </CardContent>
    </Card>
  )
}

