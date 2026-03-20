import { Card, CardContent, CardHeader } from '../components/ui'

const reportCards = [
  { title: 'Daily Sales Summary', meta: 'Includes conversions and gross totals' },
  { title: 'Inventory Health', meta: 'Aging listings and pricing movement' },
  { title: 'Lead Response', meta: 'Time-to-first-response and outcomes' },
]

export function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Reports</h1>
        <p className="mt-1 text-sm text-muted">Generate downloadable dashboards and exports.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reportCards.map((r) => (
          <Card key={r.title}>
            <CardHeader>
              <h2 className="text-base font-semibold">{r.title}</h2>
              <p className="mt-1 text-sm text-muted">{r.meta}</p>
            </CardHeader>
            <CardContent>
              <div className="h-10 w-full rounded-md border border-border bg-background/30" />
              <p className="mt-2 text-xs text-muted">Placeholder for export action.</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

