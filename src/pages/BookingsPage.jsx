import { useMemo, useState } from 'react'
import { Box } from '@mui/material'
import { bookingsRows } from '../data/bookings'
import { BookingFilterTabs } from '../components/bookings/BookingFilterTabs'
import { BookingSummaryCards } from '../components/bookings/BookingSummaryCards'
import { BookingsHeader } from '../components/bookings/BookingsHeader'
import { BookingsTable } from '../components/bookings/BookingsTable'

export function BookingsPage() {
  const [filter, setFilter] = useState('all')

  const filteredRows = useMemo(() => {
    if (filter === 'all') return bookingsRows
    return bookingsRows.filter((r) => r.status === filter)
  }, [filter])

  return (
    <Box>
      <BookingsHeader onFilter={() => {}} onExport={() => {}} />
      <BookingSummaryCards />
      <BookingFilterTabs activeKey={filter} onChange={setFilter} />
      <BookingsTable rows={filteredRows} />
    </Box>
  )
}
