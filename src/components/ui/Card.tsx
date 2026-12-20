import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  compact?: boolean
  padding?: string
}

export default function Card({ children, compact = false, padding = 'p-5' }: CardProps) {
  const spacing = compact ? 'flex items-center justify-between gap-3 px-4 py-3' : padding

  return (
    <div className={`rounded-lg border border-border bg-surface ${spacing}`}>
      {children}
    </div>
  )
}
