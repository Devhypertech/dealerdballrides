import { cn } from '../../utils/cn'
import { Card, CardContent } from './Card'
import { Badge } from './Badge'

export function StatCard({
  label,
  value,
  badge,
  icon,
  className,
}) {
  return (
    <Card className={cn('h-full', className)}>
      <CardContent className="flex h-full flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-muted">{label}</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">{value}</p>
          </div>
          {icon ? <div className="text-muted">{icon}</div> : null}
        </div>
        {badge ? (
          <Badge
            variant={badge.variant ?? 'neutral'}
            className="w-fit"
            aria-label={badge.label}
          >
            {badge.text}
          </Badge>
        ) : null}
      </CardContent>
    </Card>
  )
}

