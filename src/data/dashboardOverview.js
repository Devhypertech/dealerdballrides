export const sidebarItems = [
  { label: 'Dashboard', icon: 'LayoutGrid', path: '/' },
  { label: 'My Vehicles', icon: 'Car', path: '/vehicles' },
  { label: 'Bookings', icon: 'CalendarCheck2', path: '/bookings' },
  { label: 'Availability Calendar', icon: 'CalendarDays', path: '/availability' },
  { label: 'Earnings', icon: 'Wallet', path: '/earnings' },
  { label: 'Payouts', icon: 'HandCoins', path: '/payouts' },
  { label: 'Messages', icon: 'MessageSquareText', path: '/messages' },
  { label: 'Reviews', icon: 'Star', path: '/reviews' },
  { label: 'Documents & Verification', icon: 'BadgeCheck', path: '/documents' },
  { label: 'Settings', icon: 'Settings', path: '/settings' },
]

export const statCards = [
  {
    title: 'Total Vehicles Listed',
    value: '6',
    trend: '+12% vs last month',
    trendType: 'positive',
    icon: 'Car',
  },
  {
    title: 'Active Bookings',
    value: '2',
    trend: '+8% vs last month',
    trendType: 'positive',
    icon: 'CalendarCheck2',
  },
  {
    title: 'Monthly Earnings',
    value: '$24,500',
    trend: '+23% vs last month',
    trendType: 'positive',
    icon: 'Wallet',
  },
  {
    title: 'Pending Requests',
    value: '1',
    trend: '-5% vs last month',
    trendType: 'negative',
    icon: 'Clock3',
  },
]

export const bookings = [
  {
    bookingId: 'BK-001',
    carName: 'Range Rover Sport',
    renter: 'John Anderson',
    pickupDate: '28/02/2026',
    status: 'confirmed',
  },
  {
    bookingId: 'BK-002',
    carName: 'Tesla Model 3',
    renter: 'Sarah Williams',
    pickupDate: '26/02/2026',
    status: 'confirmed',
  },
  {
    bookingId: 'BK-003',
    carName: 'Mercedes-Benz S-Class',
    renter: 'Michael Chen',
    pickupDate: '10/03/2026',
    status: 'pending',
  },
  {
    bookingId: 'BK-004',
    carName: 'Toyota Corolla',
    renter: 'Emma Thompson',
    pickupDate: '15/02/2026',
    status: 'completed',
  },
  {
    bookingId: 'BK-005',
    carName: 'Porsche 911 Convertible',
    renter: 'David Martinez',
    pickupDate: '01/03/2026',
    status: 'cancelled',
  },
]

export const monthlyEarnings = [
  { month: 'Aug', amount: 12000 },
  { month: 'Sep', amount: 14100 },
  { month: 'Oct', amount: 16300 },
  { month: 'Nov', amount: 17800 },
  { month: 'Dec', amount: 21100 },
  { month: 'Jan', amount: 22900 },
  { month: 'Feb', amount: 24500 },
]

export const fleetVehicles = [
  {
    name: 'Mercedes-Benz S-Class',
    type: 'Luxury Sedan',
    pricePerDay: '$250 per day',
    status: 'available',
    image: '/overview/Mercedes.png',
  },
  {
    name: 'Range Rover Sport',
    type: 'SUV',
    pricePerDay: '$180 per day',
    status: 'rented',
    image: '/overview/Range.png',
  },
  {
    name: 'Porsche 911 Convertible',
    type: 'Sports Car',
    pricePerDay: '$350 per day',
    status: 'available',
    image: '/overview/Porsche.png',
  },
]

