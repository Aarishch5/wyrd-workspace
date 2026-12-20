import type { ReactNode } from 'react'

interface EmptyStateProps {
  title: string
  description?: string
  children?: ReactNode
}

export default function EmptyState({ title, description, children }: EmptyStateProps) {
  return (
    <div className="py-4" role="status">
      <p className="text-sm font-medium">{title}</p>
      {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      {children && <div className="mt-3">{children}</div>}
    </div>
  )
}
