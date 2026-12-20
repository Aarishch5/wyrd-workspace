import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import StatusTag from '../components/ui/StatusTag'
import EmptyState from '../components/ui/EmptyState'
import { salesOpportunities } from '../data/sales'
import { clients } from '../data/clients'
import { demoDate } from '../data/demo'
import type { SalesOpportunity } from '../types/sales'

export default function Sales() {
  const openSales: SalesOpportunity[] = []
  const closedSales: SalesOpportunity[] = []

  for (const sale of salesOpportunities) {
    if (sale.status === 'won' || sale.status === 'lost') {
      closedSales.push(sale)
    } else {
      openSales.push(sale)
    }
  }

  openSales.sort((a, b) => a.dueDate.localeCompare(b.dueDate))
  closedSales.sort((a, b) => a.dueDate.localeCompare(b.dueDate))
  const sortedSales = [...openSales, ...closedSales]

  return (
    <div className="max-w-6xl">
      <h1 className="text-2xl">Sales</h1>
      {salesOpportunities.length === 0 && <EmptyState title="No sales opportunities yet." />}

      <ul className="mt-4 grid gap-3 xl:grid-cols-2">
        {sortedSales.map((sale) => {
          const client = clients.find((client) => client.id === sale.clientId)
          const closed = sale.status === 'won' || sale.status === 'lost'
          const overdue = !closed && sale.dueDate < demoDate
          const dueToday = !closed && sale.dueDate === demoDate
          const date = new Date(`${sale.dueDate}T00:00:00`).toLocaleDateString('en-IN', {
            dateStyle: 'medium',
          })
          const value = sale.value.toLocaleString('en-IN', {
            style: 'currency',
            currency: sale.currency,
            maximumFractionDigits: 0,
          })

          return (
            <li key={sale.id} className="grid">
              <Card padding="px-4 py-7">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="text-lg">{sale.title}</h2>
                  {sale.status === 'lead' && <StatusTag tone="info">Lead</StatusTag>}
                  {sale.status === 'proposal' && <StatusTag tone="info">Proposal</StatusTag>}
                  {sale.status === 'negotiation' && <StatusTag tone="warning">Negotiation</StatusTag>}
                  {sale.status === 'won' && <StatusTag tone="success">Won</StatusTag>}
                  {sale.status === 'lost' && <StatusTag tone="danger">Lost</StatusTag>}
                </div>
                <p className="mt-1 text-sm">
                  {client && <Link to={`/clients/${client.id}`} className="text-accent hover:underline">{client.name}</Link>}
                  {!client && sale.clientId}
                </p>

                <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                  <div>
                    <dt className="text-muted">Owner</dt>
                    <dd className="mt-1">{sale.owner}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Due</dt>
                    <dd className="mt-1">
                      <time dateTime={sale.dueDate}>{date}</time>
                      {overdue && <p className="mt-1 text-xs text-danger">Overdue</p>}
                      {dueToday && <p className="mt-1 text-xs text-accent">Due today</p>}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Value</dt>
                    <dd className="mt-1">{value}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Priority</dt>
                    <dd className="mt-1 capitalize">{sale.priority}</dd>
                  </div>
                </dl>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-2 text-sm">
                  {sale.waitingOn === 'client' && <StatusTag tone="warning">Waiting on client</StatusTag>}
                  {sale.waitingOn === 'us' && <StatusTag tone="info">Waiting on us</StatusTag>}
                  {sale.waitingOn === 'none' && <p className="text-muted">No action needed</p>}
                  {sale.nextAction && <p>{sale.nextAction}</p>}
                </div>
              </Card>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
