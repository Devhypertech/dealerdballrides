import { Card, CardContent, CardHeader } from '../components/ui'

const pipelineStages = [
  { stage: 'Qualified leads', count: 184, value: '$2.1M' },
  { stage: 'Test drives', count: 96, value: '$1.3M' },
  { stage: 'Offers', count: 58, value: '$780K' },
  { stage: 'Negotiation', count: 31, value: '$410K' },
]

export function SalesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Sales</h1>
        <p className="mt-1 text-sm text-muted">Pipeline overview and performance snapshots.</p>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-base font-semibold">Deal pipeline</h2>
          <p className="mt-1 text-sm text-muted">Placeholder data for wiring charts/tables page-by-page.</p>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {pipelineStages.map((row) => (
              <li key={row.stage} className="flex items-center justify-between gap-4 rounded-md border border-border bg-background/30 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{row.stage}</p>
                  <p className="text-xs text-muted">{row.count} deals</p>
                </div>
                <p className="text-sm font-semibold">{row.value}</p>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

