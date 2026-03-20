import { cn } from '../../utils/cn'

export function TableWrapper({
  caption,
  className,
  children,
  ...props
}) {
  return (
    <section
      className={cn('rounded-lg border border-border bg-card shadow-card', className)}
      {...props}
    >
      {caption ? <div className="px-4 pt-4 text-sm font-medium">{caption}</div> : null}
      <div className={caption ? 'px-4 pb-4 pt-2' : 'p-4'}>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            {children}
          </table>
        </div>
      </div>
    </section>
  )
}

export function TableHeadCell({ className, ...props }) {
  return (
    <th
      scope="col"
      className={cn(
        'pb-3 pr-4 text-left text-xs font-semibold uppercase tracking-wide text-muted',
        className,
      )}
      {...props}
    />
  )
}

export function TableCell({ className, ...props }) {
  return (
    <td
      className={cn('border-t border-border/60 py-3 pr-4 text-foreground', className)}
      {...props}
    />
  )
}

