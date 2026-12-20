import { clients } from '../data/clients'
import { demoDate } from '../data/demo'
import type { AttentionItem } from '../types/attention'
import Card from './ui/Card'
import StatusTag from './ui/StatusTag'
import TableRow from './ui/TableRow'
import EmptyState from './ui/EmptyState'
import { Link } from 'react-router-dom'

interface AttentionListProps {
  items: AttentionItem[]
}

function getClientName(clientId: string) {
  const client = clients.find((client) => client.id === clientId)
  if (client) return client.name
  return clientId
}

function showDueDate(date: string) {
  const label = new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <div>
      <time dateTime={date}>{label}</time>
      {date < demoDate && <p className="mt-1 text-xs font-medium text-danger">Overdue</p>}
      {date === demoDate && <p className="mt-1 text-xs font-medium text-accent">Due today</p>}
    </div>
  )
}

function showWaitingOn(waitingOn: AttentionItem['waitingOn']) {
  if (waitingOn === 'client') {
    return <StatusTag tone="warning">Waiting on client</StatusTag>
  }

  if (waitingOn === 'us') {
    return <StatusTag tone="info">Waiting on us</StatusTag>
  }

  return <span className="text-muted">No action needed</span>
}

export default function AttentionList({ items }: AttentionListProps) {
  const sortedItems = [...items].sort((first, second) =>
    first.dueDate.localeCompare(second.dueDate),
  )

  if (items.length === 0) {
    return <EmptyState title="Nothing needs attention right now." />
  }

  return (
    <>
      <ul className="mt-4 space-y-4 xl:hidden">
        {sortedItems.map((item) => (
          <li key={item.id}>
            <Card>
              <h3 className="font-sans font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-muted"><Link to={`/clients/${item.clientId}`} className="text-accent hover:underline">{getClientName(item.clientId)}</Link> · {item.module}</p>
              <p className="mt-3 text-sm">{item.nextAction}</p>
              <div className="mt-3">{showWaitingOn(item.waitingOn)}</div>
              <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-muted">Owner</dt>
                  <dd className="mt-1">{item.owner}</dd>
                </div>
                <div>
                  <dt className="text-muted">Due</dt>
                  <dd className="mt-1">{showDueDate(item.dueDate)}</dd>
                </div>
              </dl>
            </Card>
          </li>
        ))}
      </ul>

      <div className="mt-4 hidden min-h-0 flex-1 overflow-auto xl:block" tabIndex={0} role="region" aria-label="Pending Works list">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Pending Works, earliest due dates first</caption>
          <thead className="sticky top-0 bg-page">
            <tr className="border-b border-border text-muted">
              <th scope="col" className="px-3 py-3 font-medium">Item</th>
              <th scope="col" className="px-3 py-3 font-medium">Client</th>
              <th scope="col" className="px-3 py-3 font-medium">Module</th>
              <th scope="col" className="px-3 py-3 font-medium">Owner</th>
              <th scope="col" className="px-3 py-3 font-medium">Due</th>
              <th scope="col" className="px-3 py-3 font-medium">Waiting on</th>
            </tr>
          </thead>
          <tbody>
            {sortedItems.map((item) => (
              <TableRow key={item.id}>
                <th scope="row" className="max-w-xs font-normal">
                  <p className="font-medium">{item.title}</p>
                  <p className="mt-1 text-muted">{item.nextAction}</p>
                </th>
                <td><Link to={`/clients/${item.clientId}`} className="text-accent hover:underline">{getClientName(item.clientId)}</Link></td>
                <td>{item.module}</td>
                <td>{item.owner}</td>
                <td className="whitespace-nowrap">{showDueDate(item.dueDate)}</td>
                <td>{showWaitingOn(item.waitingOn)}</td>
              </TableRow>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
