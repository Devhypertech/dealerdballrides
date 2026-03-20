import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { DashboardLayout } from '../layout/DashboardLayout'
import { DashboardOverviewPage } from '../pages/DashboardOverviewPage'
import { MyVehiclesPage } from '../pages/MyVehiclesPage'
import { BookingsPage } from '../pages/BookingsPage'
import { AvailabilityCalendarPage } from '../pages/AvailabilityCalendarPage'
import { EarningsPage } from '../pages/EarningsPage'
import { PayoutsPage } from '../pages/PayoutsPage'
import { MessagesPage } from '../pages/MessagesPage'
import { ReviewsPage } from '../pages/ReviewsPage'
import { DocumentsVerificationPage } from '../pages/DocumentsVerificationPage'
import { SettingsPage } from '../pages/SettingsPage'
import { PlaceholderPage } from '../pages/PlaceholderPage'
import { NotFoundPage } from '../pages/NotFoundPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardOverviewPage /> },
      { path: 'vehicles', element: <MyVehiclesPage /> },
      { path: 'bookings', element: <BookingsPage /> },
      { path: 'availability', element: <AvailabilityCalendarPage /> },
      { path: 'earnings', element: <EarningsPage /> },
      { path: 'payouts', element: <PayoutsPage /> },
      { path: 'messages', element: <MessagesPage /> },
      { path: 'reviews', element: <ReviewsPage /> },
      { path: 'documents', element: <DocumentsVerificationPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}

