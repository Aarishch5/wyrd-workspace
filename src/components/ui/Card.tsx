import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  compact?: boolean
}

export default function Card({ children, compact = false }: CardProps) {
  const spacing = compact ? 'flex items-center justify-between gap-3 px-4 py-3' : 'p-5'

  return (
    <div className={`rounded-lg border border-border bg-surface ${spacing}`}>
      {children}
    </div>
  )
}
