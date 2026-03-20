/** March 2026 day availability — keys are day of month (1–31) */

const march2026Statuses = {
  1: 'available',
  2: 'available',
  3: 'available',
  4: 'available',
  5: 'booked',
  6: 'booked',
  7: 'booked',
  8: 'available',
  9: 'available',
  10: 'blocked',
  11: 'blocked',
  12: 'booked',
  13: 'booked',
  14: 'available',
  15: 'booked',
  16: 'booked',
  17: 'available',
  18: 'available',
  19: 'available',
  20: 'available',
  21: 'available',
  22: 'booked',
  23: 'available',
  24: 'available',
  25: 'blocked',
  26: 'available',
  27: 'available',
  28: 'booked',
  29: 'booked',
  30: 'available',
  31: 'available',
}

/** @param {number} year
 *  @param {number} month 0–11 */
export function getDayStatus(year, month, day) {
  if (year === 2026 && month === 2) {
    return march2026Statuses[day] ?? 'available'
  }
  return 'available'
}

export const calendarLegendItems = [
  { key: 'available', label: 'Available', color: '#22c55e' },
  { key: 'booked', label: 'Booked', color: '#ef4444' },
  { key: 'blocked', label: 'Blocked', color: '#737373' },
]

export const upcomingBookingsPanel = [
  {
    id: '1',
    vehicle: 'Range Rover Sport',
    dates: 'Mar 5 - Mar 7',
    status: 'confirmed',
  },
  {
    id: '2',
    vehicle: 'Mercedes-Benz S-Class',
    dates: 'Mar 12 - Mar 13',
    status: 'pending',
  },
  {
    id: '3',
    vehicle: 'Porsche 911',
    dates: 'Mar 15 - Mar 16',
    status: 'confirmed',
  },
  {
    id: '4',
    vehicle: 'Tesla Model 3',
    dates: 'Mar 22 - Mar 23',
    status: 'confirmed',
  },
]

export const weekdayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

/** Build flat grid cells: null = empty, number = day of month */
export function buildMonthGrid(year, month) {
  const firstDow = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < firstDow; i += 1) {
    cells.push(null)
  }
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push(d)
  }
  while (cells.length % 7 !== 0) {
    cells.push(null)
  }
  return cells
}

export function formatMonthYear(year, month) {
  return new Date(year, month, 1).toLocaleString('en-US', { month: 'long', year: 'numeric' })
}
