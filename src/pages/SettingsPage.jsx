import { Box, Grid, Stack, Button } from '@mui/material'
import { SaveRounded } from '@mui/icons-material'
import { SettingsHeader } from '../components/settings/SettingsHeader'
import { SettingsSectionCard } from '../components/settings/SettingsSectionCard'
import { SettingsField } from '../components/settings/SettingsField'
import { NotificationPreferenceRow } from '../components/settings/NotificationPreferenceRow'
import { PasswordSection } from '../components/settings/PasswordSection'
import { DangerZoneCard } from '../components/settings/DangerZoneCard'
import { useMemo, useState } from 'react'
import { UpdateRounded } from '@mui/icons-material'

export function SettingsPage() {
  const [prefs, setPrefs] = useState({
    bookings: true,
    confirmations: true,
    payments: true,
    messages: true,
    reviews: false,
    marketing: false,
  })

  const actionBtnSx = useMemo(
    () => ({
      bgcolor: 'rgba(255,255,255,0.06)',
      color: '#fff',
      textTransform: 'none',
      fontWeight: 900,
      fontSize: 13,
      px: 2,
      py: 0.7,
      borderRadius: 2,
      boxShadow: 'none',
      border: '1px solid rgba(255,255,255,0.10)',
      '&:hover': { bgcolor: 'rgba(255,255,255,0.08)', boxShadow: 'none' },
    }),
    [],
  )

  return (
    <Box>
      <SettingsHeader />

      <Stack spacing={2.25} sx={{ mt: 0 }}>
        <SettingsSectionCard
          title="Business Information"
          subtitle="Update your business details"
          action={
            <Button
              variant="contained"
              startIcon={<SaveRounded sx={{ fontSize: 18 }} />}
              sx={actionBtnSx}
            >
              Save Changes
            </Button>
          }
        >
          <Grid container spacing={2.0}>
            <Grid size={{ xs: 12, md: 6 }}>
              <SettingsField label="Business Name" value="Elite Car Rentals LLC" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <SettingsField label="Contact Person" value="John Provider" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <SettingsField label="Email Address" value="john@elitecarrentals.com" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <SettingsField label="Phone Number" value="+1 (555) 123-4567" />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <SettingsField label="Business Address" value="123 Main Street, Los Angeles, CA 90001" />
            </Grid>
          </Grid>
        </SettingsSectionCard>

        <SettingsSectionCard
          title="Bank Details"
          subtitle="Manage your payout account information"
          action={
            <Button variant="contained" startIcon={<UpdateRounded sx={{ fontSize: 18 }} />} sx={actionBtnSx}>
              Update Bank Details
            </Button>
          }
        >
          <Grid container spacing={2.0}>
            <Grid size={{ xs: 12, md: 6 }}>
              <SettingsField label="Bank Name" value="Bank of America" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <SettingsField label="Account Holder Name" value="Elite Car Rentals LLC" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <SettingsField label="Account Number" value="****4532" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <SettingsField label="Routing Number" value="****0789" />
            </Grid>
          </Grid>
        </SettingsSectionCard>

        <SettingsSectionCard
          title="Notification Preferences"
          subtitle="Choose what notifications you want to receive"
        >
          <Box sx={{ borderRadius: 2, border: '1px solid rgba(255,255,255,0.06)', bgcolor: 'rgba(0,0,0,0.12)' }}>
            <Stack sx={{ p: 0 }}>
              <NotificationPreferenceRow
                title="New Booking Requests"
                description="Get notified when someone requests to book your vehicle"
                checked={prefs.bookings}
                onChange={(e) => setPrefs((p) => ({ ...p, bookings: e.target.checked }))}
              />
              <NotificationPreferenceRow
                title="Booking Confirmations"
                description="Receive confirmation when bookings are completed"
                checked={prefs.confirmations}
                onChange={(e) => setPrefs((p) => ({ ...p, confirmations: e.target.checked }))}
              />
              <NotificationPreferenceRow
                title="Payment Notifications"
                description="Get alerts about payouts and earnings"
                checked={prefs.payments}
                onChange={(e) => setPrefs((p) => ({ ...p, payments: e.target.checked }))}
              />
              <NotificationPreferenceRow
                title="New Messages"
                description="Notifications for new customer messages"
                checked={prefs.messages}
                onChange={(e) => setPrefs((p) => ({ ...p, messages: e.target.checked }))}
              />
              <NotificationPreferenceRow
                title="Review Notifications"
                description="Get notified when customers leave reviews"
                checked={prefs.reviews}
                onChange={(e) => setPrefs((p) => ({ ...p, reviews: e.target.checked }))}
              />
              <NotificationPreferenceRow
                title="Marketing Emails"
                description="Receive tips, updates, and promotional content"
                checked={prefs.marketing}
                onChange={(e) => setPrefs((p) => ({ ...p, marketing: e.target.checked }))}
              />
            </Stack>
          </Box>
        </SettingsSectionCard>

        <PasswordSection />

        <DangerZoneCard />
      </Stack>
    </Box>
  )
}

