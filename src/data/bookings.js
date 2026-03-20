/** Bookings page — static demo data */

export const bookingSummaryCards = [
  { key: 'total', title: 'Total Bookings', value: '5' },
  { key: 'confirmed', title: 'Confirmed', value: '2' },
  { key: 'pending', title: 'Pending', value: '1' },
  { key: 'completed', title: 'Completed', value: '1' },
]

export const bookingFilterTabs = [
  { key: 'all', label: 'All' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'pending', label: 'Pending' },
  { key: 'completed', label: 'Completed' },
  { key: 'cancelled', label: 'Cancelled' },
]

export const bookingsRows = [
  {
    bookingId: 'BK-001',
    carName: 'Range Rover Sport',
    renterName: 'John Anderson',
    contact: 'john.anderson@example.com',
    pickupDate: '28/02/2026',
    dropoffDate: '05/03/2026',
    amount: '$1260',
    status: 'confirmed',
  },
  {
    bookingId: 'BK-002',
    carName: 'Tesla Model 3',
    renterName: 'Sarah Williams',
    contact: 'sarah.williams@example.com',
    pickupDate: '26/02/2026',
    dropoffDate: '01/03/2026',
    amount: '$480',
    status: 'confirmed',
  },
  {
    bookingId: 'BK-003',
    carName: 'Mercedes-Benz S-Class',
    renterName: 'Michael Chen',
    contact: 'michael.chen@example.com',
    pickupDate: '10/03/2026',
    dropoffDate: '15/03/2026',
    amount: '$1250',
    status: 'pending',
  },
  {
    bookingId: 'BK-004',
    carName: 'Toyota Corolla',
    renterName: 'Emma Thompson',
    contact: 'emma.thompson@example.com',
    pickupDate: '15/02/2026',
    dropoffDate: '20/02/2026',
    amount: '$325',
    status: 'completed',
  },
  {
    bookingId: 'BK-005',
    carName: 'Porsche 911 Convertible',
    renterName: 'David Martinez',
    contact: 'david.martinez@example.com',
    pickupDate: '01/03/2026',
    dropoffDate: '03/03/2026',
    amount: '$700',
    status: 'cancelled',
  },
]
