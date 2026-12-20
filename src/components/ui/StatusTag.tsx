import type { ReactNode } from 'react'

interface StatusTagProps {
  children: ReactNode
  tone: 'warning' | 'info'
}

export default function StatusTag({ children, tone }: StatusTagProps) {
  let color = 'bg-info-bg text-info'

  if (tone === 'warning') {
    color = 'bg-warning-bg text-warning'
  }

  return (
    <span className={`inline-block rounded px-2 py-1 text-xs font-medium ${color}`}>
      {children}
    </span>
  )
}
