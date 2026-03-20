import { TableCell, TableHeadCell, TableWrapper } from '../ui/TableWrapper'

export function RecentActivityTable({ rows }) {
  return (
    <TableWrapper caption="Recent Activity" className="mt-2">
      <thead>
        <tr>
          <TableHeadCell>Time</TableHeadCell>
          <TableHeadCell>Source</TableHeadCell>
          <TableHeadCell>Activity</TableHeadCell>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id} className="hover:bg-muted/20">
            <TableCell className="text-muted">{row.time}</TableCell>
            <TableCell className="font-medium">{row.actor}</TableCell>
            <TableCell>{row.title}</TableCell>
          </tr>
        ))}
      </tbody>
    </TableWrapper>
  )
}

