import { cn } from '../../utils/cn'

export function Card({ className, ...props }) {
  return (
    <section
      className={cn('rounded-lg border border-border bg-card shadow-card', className)}
      {...props}
    />
  )
}

export function CardHeader({ className, ...props }) {
  return <header className={cn('p-4 pb-2', className)} {...props} />
}

export function CardContent({ className, ...props }) {
  return <div className={cn('p-4 pt-2', className)} {...props} />
}

export function CardFooter({ className, ...props }) {
  return <footer className={cn('p-4 pt-0', className)} {...props} />
}

