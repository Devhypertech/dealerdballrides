import { DownloadOutlined } from '@mui/icons-material'
import { Box, Card, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import { StatusBadge } from './StatusBadge'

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

export function PayoutHistoryTable({ rows }) {
  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: '#282828',
        backgroundColor: '#282828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        overflow: 'hidden',
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
      }}
    >
      <Box sx={{ px: 2.5, pt: 2, pb: 1.25 }}>
        <Typography sx={{ fontWeight: 900, fontSize: 15, color: '#fff' }}>Payout History</Typography>
      </Box>

      <TableContainer sx={{ maxWidth: '100%', overflowX: 'auto' }}>
        <Table size="small" sx={{ minWidth: 980 }}>
          <TableHead>
            <TableRow>
              {['Payout ID', 'Date', 'Amount', 'Method', 'Account', 'Status', 'Action'].map((h) => (
                <TableCell key={h} sx={{ ...headSx, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <Typography
                    variant="caption"
                    sx={{ fontWeight: 800, fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.3 }}
                  >
                    {h}
                  </Typography>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.payoutId} hover sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.03)' } }}>
                <TableCell sx={{ ...cellSx, fontWeight: 700, whiteSpace: 'nowrap' }}>{row.payoutId}</TableCell>
                <TableCell sx={{ ...cellSx, whiteSpace: 'nowrap' }}>{row.date}</TableCell>
                <TableCell sx={{ ...cellSx, color: '#4ade80', fontWeight: 800, whiteSpace: 'nowrap' }}>{row.amount}</TableCell>
                <TableCell sx={cellSx}>{row.method}</TableCell>
                <TableCell sx={{ ...cellSx, color: 'rgba(255,255,255,0.72)' }}>{row.account}</TableCell>
                <TableCell sx={cellSx}>
                  <StatusBadge status={row.status} />
                </TableCell>
                <TableCell sx={cellSx}>
                  <IconButton
                    size="small"
                    aria-label="Download payout"
                    sx={{
                      width: 34,
                      height: 34,
                      borderRadius: 1.5,
                      bgcolor: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: 'rgba(255,255,255,0.72)',
                      '&:hover': { bgcolor: 'rgba(255,255,255,0.07)', color: '#fff' },
                    }}
                  >
                    <DownloadOutlined sx={{ fontSize: 18 }} />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  )
}

