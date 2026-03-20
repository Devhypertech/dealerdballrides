import { Button, Stack, Typography } from '@mui/material'

export function SectionHeader({ title, actionLabel, onAction }) {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
      <Typography variant="h6">{title}</Typography>
      {actionLabel ? (
        <Button
          variant="outlined"
          onClick={onAction}
          sx={{ textTransform: 'none', borderRadius: 2, borderColor: 'rgba(148,163,184,0.28)' }}
        >
          {actionLabel}
        </Button>
      ) : null}
    </Stack>
  )
}

