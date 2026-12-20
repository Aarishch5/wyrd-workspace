import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
}

export default function Card({ children }: CardProps) {
  return (
    <div className="rounded-lg border border-border bg-surface p-5">
      {children}
    </div>
  )
}
