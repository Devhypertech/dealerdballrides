import { VisibilityOutlined } from '@mui/icons-material'
import {
  Card,
  CardContent,
  IconButton,
  Button,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { StatusBadge } from './StatusBadge'

export function BookingTable({ rows }) {
  return (
    <Card
      sx={{
        height: '100%',
        bgcolor: 'background.paper',
        borderRadius: 2,
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: 'none',
        minHeight: 330,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardContent sx={{ p: 2.2, '&:last-child': { pb: 2.2 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.25 }}>
          <Typography variant="h6" sx={{ fontSize: 15, fontWeight: 900 }}>
            Recent Bookings
          </Typography>
          <Button
            variant="outlined"
            size="small"
            sx={{
              textTransform: 'none',
              borderRadius: 2,
              borderColor: 'rgba(148,163,184,0.28)',
              color: 'rgba(148,163,184,0.95)',
              fontWeight: 900,
              px: 1.6,
              py: 0.55,
              '&:hover': { borderColor: 'rgba(148,163,184,0.45)', bgcolor: 'rgba(148,163,184,0.05)' },
            }}
          >
            View All
          </Button>
        </Stack>

        <Table size="small" sx={{ '& th, & td': { borderColor: 'rgba(148,163,184,0.10)' } }}>
          <TableHead>
            <TableRow>
              {['Booking ID', 'Car Name', 'Renter Name', 'Pickup Date', 'Status', 'Action'].map((head) => (
                <TableCell
                  key={head}
                  sx={{
                    color: 'rgba(148,163,184,0.95)',
                    fontWeight: 900,
                    fontSize: 12,
                    py: 1.25,
                  }}
                >
                  {head}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.bookingId}
                hover
                sx={{
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.03)' },
                }}
              >
                <TableCell sx={{ fontWeight: 900, fontSize: 12.5, py: 1.1, whiteSpace: 'nowrap' }}>{row.bookingId}</TableCell>
                <TableCell sx={{ fontWeight: 800, fontSize: 12.5, py: 1.1 }}>{row.carName}</TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: 12.5, py: 1.1 }}>{row.renter}</TableCell>
                <TableCell sx={{ fontSize: 12.5, py: 1.1, color: 'rgba(148,163,184,0.95)', whiteSpace: 'nowrap' }}>{row.pickupDate}</TableCell>
                <TableCell sx={{ py: 1.1 }}>
                  <StatusBadge status={row.status} />
                </TableCell>
                <TableCell sx={{ py: 1.1 }}>
                  <IconButton
                    size="small"
                    sx={{
                      bgcolor: 'rgba(148,163,184,0.06)',
                      border: '1px solid rgba(148,163,184,0.18)',
                      '&:hover': { bgcolor: 'rgba(148,163,184,0.10)' },
                    }}
                  >
                    <VisibilityOutlined fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

