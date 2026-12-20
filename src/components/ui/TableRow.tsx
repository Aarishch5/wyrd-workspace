import type { ReactNode } from 'react'

export default function TableRow({ children }: { children: ReactNode }) {
  return <tr className="border-b border-border [&>th]:px-3 [&>th]:py-4 [&>td]:px-3 [&>td]:py-4">{children}</tr>
}
