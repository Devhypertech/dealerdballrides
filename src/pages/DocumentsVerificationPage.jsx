import { Box, Grid } from '@mui/material'
import { documentCategories } from '../data/documentsVerification'
import { DocumentsHeader } from '../components/documents/DocumentsHeader'
import { VerificationBannerCard } from '../components/documents/VerificationBanner'
import { DocumentCategoryCard } from '../components/documents/DocumentCategoryCard'
import { UploadedDocumentsCard } from '../components/documents/UploadedDocumentsCard'
import { ImportantInfoCard } from '../components/documents/ImportantInfoCard'

export function DocumentsVerificationPage() {
  return (
    <Box>
      <DocumentsHeader />

      <VerificationBannerCard />

      <Grid container spacing={2.5} sx={{ mt: 0 }}>
        {documentCategories.map((cat) => (
          <Grid key={cat.key} size={{ xs: 12, md: 4 }}>
            <DocumentCategoryCard {...cat} />
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 2.5 }}>
        <UploadedDocumentsCard />
      </Box>

      <Box sx={{ mt: 2.5 }}>
        <ImportantInfoCard />
      </Box>
    </Box>
  )
}

