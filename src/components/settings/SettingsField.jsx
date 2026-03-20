import { Box, TextField, Typography } from '@mui/material'

export function SettingsField({
  label,
  value,
  readOnly = true,
  type = 'text',
  autoComplete,
  onChange,
  placeholder,
}) {
  if (readOnly) {
    return (
      <Box>
        <Typography sx={{ fontSize: 12, fontWeight: 700, color: 'rgba(148,163,184,0.85)', mb: 0.7, lineHeight: 1.2 }}>
          {label}
        </Typography>
        <Box
          sx={{
            borderRadius: 2,
            bgcolor: '#323232',
            border: '1px solid rgba(255,255,255,0.08)',
            px: 2,
            py: 1.05,
            minHeight: 44,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Typography sx={{ color: 'rgba(255,255,255,0.92)', fontWeight: 700, fontSize: 13, lineHeight: 1.2 }}>
            {value}
          </Typography>
        </Box>
      </Box>
    )
  }

  return (
    <Box>
      <Typography sx={{ fontSize: 12, fontWeight: 700, color: 'rgba(148,163,184,0.85)', mb: 0.7, lineHeight: 1.2 }}>
        {label}
      </Typography>
      <TextField
        fullWidth
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        InputProps={{
          sx: {
            borderRadius: 2,
            bgcolor: '#323232',
          },
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
            bgcolor: '#323232',
            border: '1px solid rgba(255,255,255,0.08)',
            '& fieldset': { borderColor: 'rgba(255,255,255,0.08)' },
          },
          input: { color: '#fff', fontWeight: 700, fontSize: 13, padding: '12px 14px' },
          '& .MuiInputBase-input::placeholder': { color: 'rgba(255,255,255,0.35)' },
        }}
        variant="outlined"
      />
    </Box>
  )
}

