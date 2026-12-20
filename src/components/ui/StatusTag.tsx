import type { ReactNode } from 'react'

interface StatusTagProps {
  children: ReactNode
  tone: 'warning' | 'info' | 'danger' | 'success'
}

export default function StatusTag({ children, tone }: StatusTagProps) {
  let color = 'bg-info-bg text-info'

  if (tone === 'warning') {
    color = 'bg-warning-bg text-warning'
  }
  if (tone === 'danger') {
    color = 'bg-danger-bg text-danger'
  }
  if (tone === 'success') {
    color = 'bg-success-bg text-success'
  }

  return (
    <span className={`inline-block rounded px-2 py-1 text-xs font-medium ${color}`}>
      {children}
    </span>
  )
}
