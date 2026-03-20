import { Box, Card, Typography, Stack } from '@mui/material'
import {
  ArticleOutlined,
  BadgeOutlined,
  DescriptionOutlined,
} from '@mui/icons-material'

const iconMap = {
  DescriptionOutlined,
  ArticleOutlined,
  BadgeOutlined,
}

export function DocumentCategoryCard({ title, subtitle, icon, tint, tintBorder, iconColor }) {
  const Icon = iconMap[icon] ?? DescriptionOutlined

  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: '#282828',
        backgroundColor: '#282828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        boxShadow: '0 8px 24px rgba(0,0,0,0.10)',
        px: 2,
        py: 2.2,
        height: '100%',
      }}
    >
      <Stack alignItems="center" spacing={1.2} sx={{ textAlign: 'center' }}>
        <Box
          sx={{
            width: 54,
            height: 54,
            borderRadius: 999,
            bgcolor: tint ?? 'rgba(59,130,246,0.14)',
            border: `1px solid ${tintBorder ?? 'rgba(59,130,246,0.30)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: iconColor ?? '#60a5fa',
          }}
        >
          <Icon sx={{ fontSize: 24 }} />
        </Box>

        <Typography sx={{ fontWeight: 900, fontSize: 15, color: '#fff', lineHeight: 1.2 }}>{title}</Typography>
        <Typography sx={{ color: 'rgba(148,163,184,0.9)', fontSize: 12.5, fontWeight: 600, lineHeight: 1.35 }}>
          {subtitle}
        </Typography>
      </Stack>
    </Card>
  )
}

