import type { ReactNode } from 'react'

interface AlertProps {
  title: string
  children?: ReactNode
}

export default function Alert({ title, children }: AlertProps) {
  return (
    <div role="note" className="rounded border border-info/30 bg-info-bg px-4 py-3 text-sm text-info">
      <p className="font-medium">{title}</p>
      {children && <div className="mt-1">{children}</div>}
    </div>
  )
}
