import { VisibilityOutlined } from '@mui/icons-material'
import {
  Box,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { BookingStatusBadge } from './BookingStatusBadge'

const headSx = {
  borderColor: 'rgba(255,255,255,0.08)',
  py: 1.25,
  px: 1.5,
}

const cellSx = {
  borderColor: 'rgba(255,255,255,0.06)',
  py: 1.25,
  px: 1.5,
  fontSize: 13,
  color: 'rgba(255,255,255,0.92)',
}

export function BookingsTable({ rows }) {
  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: '#282828',
        backgroundColor: '#282828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        overflow: 'hidden',
        boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
      }}
    >
      <Box sx={{ px: 2, pt: 1.75, pb: 1 }}>
        <Typography sx={{ fontWeight: 700, fontSize: 15, color: '#fff' }}>All Bookings</Typography>
      </Box>
      <TableContainer sx={{ maxWidth: '100%', overflowX: 'auto' }}>
        <Table size="small" sx={{ minWidth: 960 }}>
          <TableHead>
            <TableRow>
              {[
                'Booking ID',
                'Car Name',
                'Renter Name',
                'Contact',
                'Pickup Date',
                'Dropoff Date',
                'Amount',
                'Status',
                'Action',
              ].map((h) => (
                <TableCell key={h} sx={{ ...headSx, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <Typography variant="caption" sx={{ fontWeight: 700, fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.3 }}>
                    {h}
                  </Typography>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.bookingId} hover sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.03)' } }}>
                <TableCell sx={{ ...cellSx, fontWeight: 600, whiteSpace: 'nowrap' }}>{row.bookingId}</TableCell>
                <TableCell sx={cellSx}>{row.carName}</TableCell>
                <TableCell sx={cellSx}>{row.renterName}</TableCell>
                <TableCell sx={{ ...cellSx, color: 'rgba(255,255,255,0.55)', fontSize: 12 }}>{row.contact}</TableCell>
                <TableCell sx={{ ...cellSx, whiteSpace: 'nowrap' }}>{row.pickupDate}</TableCell>
                <TableCell sx={{ ...cellSx, whiteSpace: 'nowrap' }}>{row.dropoffDate}</TableCell>
                <TableCell sx={{ ...cellSx, fontWeight: 600, whiteSpace: 'nowrap' }}>{row.amount}</TableCell>
                <TableCell sx={cellSx}>
                  <BookingStatusBadge status={row.status} />
                </TableCell>
                <TableCell sx={cellSx}>
                  <Box
                    component="button"
                    type="button"
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.5,
                      border: 'none',
                      background: 'none',
                      cursor: 'pointer',
                      p: 0,
                      color: 'rgba(255,255,255,0.65)',
                      '&:hover': { color: '#fff' },
                    }}
                  >
                    <VisibilityOutlined sx={{ fontSize: 17 }} />
                    <Typography component="span" sx={{ fontSize: 12, fontWeight: 600 }}>
                      View
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  )
}
