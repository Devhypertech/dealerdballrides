/** Messages page — static demo data */

export const conversations = [
  {
    id: 'john',
    name: 'John Anderson',
    initials: 'JA',
    statusText: 'Active now',
    unread: true,
    preview: "Hi, I'd like to extend my booking by 2 days. Is that possible?",
    time: '10:30',
    messages: [
      {
        id: 'm1',
        direction: 'incoming',
        text: "Hi, I'd like to extend my booking by 2 days. Is that possible?",
        time: '10:30 AM',
      },
      {
        id: 'm2',
        direction: 'outgoing',
        text: 'Hello! Yes, that’s possible. Let me check the availability for you.',
        time: '10:32 AM',
      },
      {
        id: 'm3',
        direction: 'outgoing',
        text: 'Good news! The vehicle is available for the extra 2 days. I’ll update your booking and send you the revised invoice.',
        time: '10:35 AM',
      },
      {
        id: 'm4',
        direction: 'incoming',
        text: 'Perfect! Thank you so much for the quick response.',
        time: '10:37 AM',
      },
    ],
  },
  {
    id: 'sarah',
    name: 'Sarah Williams',
    initials: 'SW',
    statusText: 'Away',
    unread: false,
    preview: 'Thank you for the great service!',
    time: '15:45',
    messages: [
      { id: 's1', direction: 'incoming', text: 'Thank you for the great service!', time: '15:45' },
    ],
  },
  {
    id: 'michael',
    name: 'Michael Chen',
    initials: 'MC',
    statusText: 'Away',
    unread: false,
    preview: 'What documents do I need for pickup?',
    time: '09:20',
    messages: [{ id: 'm5', direction: 'incoming', text: 'What documents do I need for pickup?', time: '09:20' }],
  },
]

