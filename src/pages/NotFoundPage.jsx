import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '../components/ui'

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-1 text-sm text-muted">The route you requested doesn&apos;t exist.</p>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-base font-semibold">Go back</h2>
        </CardHeader>
        <CardContent>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-muted/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <span aria-hidden="true">&lt;</span> Back to overview
          </Link>
          <p className="mt-3 text-xs text-muted">
            You can add more pages in <code className="rounded bg-muted/20 px-2 py-1">src/pages</code>.
          </p>
        </CardContent>
      </Card>

    </div>
  )
}

