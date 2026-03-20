import { Card, CardContent, CardHeader } from '../components/ui'

const customerInsights = [
  { label: 'Active buyers', value: '1,284', meta: 'Returning leads' },
  { label: 'Follow-ups due', value: '76', meta: 'Next 24 hours' },
  { label: 'Avg response time', value: '2h 14m', meta: 'Last 30 days' },
]

export function CustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Customers</h1>
        <p className="mt-1 text-sm text-muted">Lead engagement and customer funnel signals.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {customerInsights.map((item) => (
          <Card key={item.label}>
            <CardContent className="p-4">
              <p className="text-sm font-medium text-muted">{item.label}</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">{item.value}</p>
              <p className="mt-1 text-sm text-muted">{item.meta}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-base font-semibold">Customers list (placeholder)</h2>
          <p className="mt-1 text-sm text-muted">Add paginated table and filters next.</p>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border bg-background/30 p-4 text-sm text-muted">
            Figma table replication goes here.
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

