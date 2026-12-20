import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import StatusTag from '../components/ui/StatusTag'
import EmptyState from '../components/ui/EmptyState'
import { invoices } from '../data/invoices'
import { clients } from '../data/clients'
import { demoDate } from '../data/demo'

export default function Finance() {
  const sortedInvoices = [...invoices].sort((first, second) => {
    const firstPaid = first.status === 'paid'
    const secondPaid = second.status === 'paid'

    if (firstPaid && !secondPaid) return 1
    if (secondPaid && !firstPaid) return -1

    return first.dueDate.localeCompare(second.dueDate)
  })

  return (
    <div className="max-w-6xl">
      <h1 className="text-2xl">Finance</h1>
      {invoices.length === 0 && <EmptyState title="No invoices yet." />}

      <ul className="mt-4 grid gap-3 xl:grid-cols-2">
        {sortedInvoices.map((invoice) => {
          const client = clients.find((client) => client.id === invoice.clientId)
          const paid = invoice.status === 'paid'
          const overdue = !paid && invoice.dueDate < demoDate
          const dueToday = !paid && invoice.dueDate === demoDate
          const date = new Date(`${invoice.dueDate}T00:00:00`).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })
          const amount = invoice.amount.toLocaleString('en-IN', {
            style: 'currency',
            currency: invoice.currency,
            maximumFractionDigits: 0,
          })

          return (
            <li key={invoice.id} className="grid">
              <Card padding="px-4 py-7">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="text-lg">{invoice.title}</h2>
                  {invoice.status === 'draft' && <StatusTag tone="info">Draft</StatusTag>}
                  {invoice.status === 'sent' && <StatusTag tone="warning">Awaiting payment</StatusTag>}
                  {paid && <StatusTag tone="success">Paid</StatusTag>}
                </div>
                <p className="mt-1 text-sm">
                  {client && <Link to={`/clients/${client.id}`} className="text-accent hover:underline">{client.name}</Link>}
                  {!client && invoice.clientId}
                </p>

                <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-muted">Owner</dt>
                    <dd className="mt-1">{invoice.owner}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Due</dt>
                    <dd className="mt-1">
                      <time dateTime={invoice.dueDate}>{date}</time>
                      {overdue && <p className="mt-1 text-xs text-danger">Overdue</p>}
                      {dueToday && <p className="mt-1 text-xs text-accent">Due today</p>}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Amount</dt>
                    <dd className="mt-1">{amount}</dd>
                  </div>
                </dl>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-2 text-sm">
                  {invoice.waitingOn === 'client' && <StatusTag tone="warning">Waiting on client</StatusTag>}
                  {invoice.waitingOn === 'us' && <StatusTag tone="info">Waiting on us</StatusTag>}
                  {invoice.waitingOn === 'none' && <p className="text-muted">No action needed</p>}
                  {invoice.nextAction && <p>{invoice.nextAction}</p>}
                </div>
              </Card>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
