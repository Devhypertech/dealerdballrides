/** Reviews page — static demo data */

export const reviewsHeader = {
  title: 'Reviews',
  subtitle: 'See what renters are saying about your vehicles',
}

export const reviewsStatCards = [
  {
    key: 'avg',
    title: 'Average Rating',
    value: '4.8',
    icon: 'Average',
    showRatingStars: true,
    tint: 'rgba(245, 158, 11, 0.16)',
    tintBorder: 'rgba(245, 158, 11, 0.35)',
    iconColor: '#fbbf24',
  },
  {
    key: 'total',
    title: 'Total Reviews',
    value: '4',
    icon: 'Total',
    subtext: 'All time',
    tint: 'rgba(59, 130, 246, 0.16)',
    tintBorder: 'rgba(59, 130, 246, 0.35)',
    iconColor: '#60a5fa',
  },
  {
    key: 'fiveStar',
    title: '5-Star Reviews',
    value: '3',
    icon: 'Five',
    subtext: '75% of total',
    tint: 'rgba(34, 197, 94, 0.14)',
    tintBorder: 'rgba(34, 197, 94, 0.35)',
    iconColor: '#4ade80',
  },
  {
    key: 'thisMonth',
    title: 'This Month',
    value: '2',
    icon: 'Month',
    subtext: 'New reviews',
    tint: 'rgba(168, 85, 247, 0.16)',
    tintBorder: 'rgba(168, 85, 247, 0.35)',
    iconColor: '#c084fc',
  },
]

export const ratingDistributionRows = [
  { stars: 5, count: 3, percent: 75 },
  { stars: 4, count: 1, percent: 25 },
  { stars: 3, count: 0, percent: 0 },
  { stars: 2, count: 0, percent: 0 },
  { stars: 1, count: 0, percent: 0 },
]

export const recentReviews = [
  {
    id: 'r1',
    initials: 'JA',
    reviewer: 'John Anderson',
    vehicle: 'Range Rover Sport',
    text: 'Amazing vehicle! Very comfortable and smooth ride. The rental process was seamless.',
    rating: 5,
    date: '20/02/2026',
  },
  {
    id: 'r2',
    initials: 'SW',
    reviewer: 'Sarah Williams',
    vehicle: 'Tesla Model 3',
    text: 'Loved driving this electric car! Clean, modern, and eco-friendly.',
    rating: 5,
    date: '18/02/2026',
  },
  {
    id: 'r3',
    initials: 'ET',
    reviewer: 'Emma Thompson',
    vehicle: 'Toyota Corolla',
    text: 'Great value for money. Perfect for city driving.',
    rating: 4,
    date: '21/02/2026',
  },
  {
    id: 'r4',
    initials: 'RL',
    reviewer: 'Robert Lee',
    vehicle: 'Mercedes-Benz S-Class',
    text: 'Luxury experience from start to finish. Highly recommended.',
    rating: 5,
    date: '17/02/2026',
  },
]

