/** Payouts page — static demo data */

export const payoutSummaryCards = [
  {
    key: 'totalPaidOut',
    title: 'Total Paid Out',
    value: '$60,500',
    subtext: 'Lifetime earnings',
    icon: 'AttachMoney',
    tint: 'rgba(59, 130, 246, 0.16)',
    tintBorder: 'rgba(59, 130, 246, 0.35)',
    iconColor: '#60a5fa',
  },
  {
    key: 'pendingPayout',
    title: 'Pending Payout',
    value: '$12,000',
    subtext: 'Due on Mar 1, 2026',
    icon: 'Schedule',
    tint: 'rgba(245, 158, 11, 0.16)',
    tintBorder: 'rgba(245, 158, 11, 0.38)',
    iconColor: '#fbbf24',
  },
  {
    key: 'lastPayout',
    title: 'Last Payout',
    value: '$18,500',
    subtext: 'Feb 1, 2026',
    icon: 'Paid',
    tint: 'rgba(239, 68, 68, 0.13)',
    tintBorder: 'rgba(239, 68, 68, 0.32)',
    iconColor: '#fb7185',
  },
  {
    key: 'availableBalance',
    title: 'Available Balance',
    value: '$24,000',
    subtext: 'Ready to withdraw',
    icon: 'Wallet',
    tint: 'rgba(168, 85, 247, 0.18)',
    tintBorder: 'rgba(168, 85, 247, 0.38)',
    iconColor: '#c084fc',
  },
]

export const payoutMethod = {
  bankName: 'Bank of America',
  accountSubtext: 'Account ending in 4532',
  status: 'active',
}

export const payoutHistoryRows = [
  {
    payoutId: 'PAY-001',
    date: '01/02/2026',
    amount: '$18,500',
    method: 'Bank Transfer',
    account: '****4532',
    status: 'completed',
  },
  {
    payoutId: 'PAY-002',
    date: '01/01/2026',
    amount: '$15,800',
    method: 'Bank Transfer',
    account: '****4532',
    status: 'completed',
  },
  {
    payoutId: 'PAY-003',
    date: '01/12/2025',
    amount: '$14,200',
    method: 'Bank Transfer',
    account: '****4532',
    status: 'completed',
  },
  {
    payoutId: 'PAY-004',
    date: '01/03/2026',
    amount: '$12,000',
    method: 'Bank Transfer',
    account: '****4532',
    status: 'pending',
  },
]

export const payoutSchedule = {
  title: 'Automatic Monthly Payouts',
  description:
    'Your earnings are automatically transferred to your bank account on the 1st of each month. Minimum payout threshold: $100',
}

