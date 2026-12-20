import Card from './ui/Card'
import EmptyState from './ui/EmptyState'
import { demoDate } from '../data/demo'
import type { AttentionItem } from '../types/attention'

interface WaitingListProps {
  title: string
  items: AttentionItem[]
  emptyMessage: string
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function WaitingList({ title, items, emptyMessage }: WaitingListProps) {
  const sortedItems = [...items].sort((first, second) =>
    first.dueDate.localeCompare(second.dueDate),
  )

  return (
    <Card>
      <h2 className="text-lg">{title}</h2>
      {items.length === 0 && <EmptyState title={emptyMessage} />}
      <ul className="divide-y divide-border">
        {sortedItems.map((item) => (
          <li key={item.id} className="py-3 last:pb-0">
            <p className="text-sm font-medium">{item.nextAction}</p>
            <p className="mt-1 text-sm text-muted">{item.module} · {item.title}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
              <p><span className="text-muted">Owner:</span> {item.owner}</p>
              <p>
                <span className="text-muted">Due:</span>{' '}
                <time dateTime={item.dueDate}>{formatDate(item.dueDate)}</time>
                {item.dueDate < demoDate && <span className="ml-2 text-danger">Overdue</span>}
                {item.dueDate === demoDate && <span className="ml-2 text-accent">Due today</span>}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
