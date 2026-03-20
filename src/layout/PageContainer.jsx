import { cn } from '../utils/cn'

export function PageContainer({ className, ...props }) {
  return (
    <main
      id="main"
      className={cn('flex-1 px-4 py-6 md:px-6 md:py-8 lg:px-8', className)}
      {...props}
    />
  )
}

export function PageInner({ className, ...props }) {
  return (
    <div className={cn('mx-auto w-full max-w-7xl', className)} {...props} />
  )
}

