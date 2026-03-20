import { useState } from 'react'
import { Box, Button, Stack } from '@mui/material'
import { SaveRounded } from '@mui/icons-material'
import { SettingsField } from './SettingsField'
import { SettingsSectionCard } from './SettingsSectionCard'

export function PasswordSection() {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const actionBtn = (
    <Button
      variant="contained"
      startIcon={<SaveRounded sx={{ fontSize: 18 }} />}
      sx={{
        bgcolor: 'rgba(255,255,255,0.06)',
        color: '#fff',
        textTransform: 'none',
        fontWeight: 800,
        fontSize: 13,
        px: 2,
        py: 0.7,
        borderRadius: 2,
        boxShadow: 'none',
        border: '1px solid rgba(255,255,255,0.10)',
        '&:hover': { bgcolor: 'rgba(255,255,255,0.08)', boxShadow: 'none' },
      }}
    >
      Update Password
    </Button>
  )

  return (
    <SettingsSectionCard
      title="Change Password"
      subtitle="Update your password to keep your account secure"
      action={actionBtn}
    >
      <Stack spacing={2.0}>
        <Box>
          <SettingsField
            label="Current Password"
            value={currentPassword}
            readOnly={false}
            type="password"
            autoComplete="current-password"
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder=""
          />
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 2.0,
          }}
        >
          <SettingsField
            label="New Password"
            value={newPassword}
            readOnly={false}
            type="password"
            autoComplete="new-password"
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder=""
          />
          <SettingsField
            label="Confirm New Password"
            value={confirmPassword}
            readOnly={false}
            type="password"
            autoComplete="new-password"
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder=""
          />
        </Box>
      </Stack>
    </SettingsSectionCard>
  )
}

