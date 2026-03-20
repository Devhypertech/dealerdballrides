/** Earnings page — static demo data */

export const earningsHeaderStats = [
  {
    key: 'totalRevenue',
    title: 'Total Revenue',
    value: '$28,235',
    subtext: '+23% from last month',
    icon: 'AttachMoney',
    tint: 'rgba(59, 130, 246, 0.16)',
    tintBorder: 'rgba(59, 130, 246, 0.35)',
    iconColor: '#60a5fa',
  },
  {
    key: 'netEarnings',
    title: 'Net Earnings',
    value: '$24,000',
    subtext: 'After platform fees',
    icon: 'Paid',
    tint: 'rgba(34, 197, 94, 0.14)',
    tintBorder: 'rgba(34, 197, 94, 0.35)',
    iconColor: '#4ade80',
  },
  {
    key: 'platformFees',
    title: 'Platform Fees',
    value: '$4,235',
    subtext: '15% of gross revenue',
    icon: 'MoneyOff',
    tint: 'rgba(239, 68, 68, 0.14)',
    tintBorder: 'rgba(239, 68, 68, 0.35)',
    iconColor: '#f87171',
  },
  {
    key: 'nextPayout',
    title: 'Next Payout',
    value: '$12,000',
    subtext: 'Due on Mar 1, 2026',
    icon: 'CalendarMonth',
    tint: 'rgba(168, 85, 247, 0.18)',
    tintBorder: 'rgba(168, 85, 247, 0.35)',
    iconColor: '#c084fc',
  },
]

export const revenueTrendData = [
  { month: 'Aug', amount: 12800 },
  { month: 'Sep', amount: 15600 },
  { month: 'Oct', amount: 14100 },
  { month: 'Nov', amount: 18900 },
  { month: 'Dec', amount: 22100 },
  { month: 'Jan', amount: 20100 },
  { month: 'Feb', amount: 24600 },
]

export const earningsByVehicleData = [
  { vehicle: 'Mercedes-Benz S-Class', value: 7600 },
  { vehicle: 'Porsche 911', value: 6800 },
  { vehicle: 'Range Rover Sport', value: 5400 },
  { vehicle: 'Tesla Model 3', value: 3500 },
  { vehicle: 'Honda Odyssey', value: 2100 },
  { vehicle: 'Toyota Corolla', value: 1700 },
]

export const revenueBreakdownRows = [
  { key: 'gross', label: 'Gross Revenue', amountText: '+$28,235', tone: 'positive' },
  {
    key: 'fees',
    label: 'Platform Fees (15%)',
    amountText: '-$4,235',
    tone: 'negative',
    showRedDot: true,
  },
  { key: 'net', label: 'Net Earnings', amountText: '+$24,000', tone: 'positive' },
]

export const payoutRow = { label: 'Available for Payout', amountText: '$24,000' }

