import Card from './ui/Card'
import { projects } from '../data/projects'
import { invoices } from '../data/invoices'
import { hiringRequests } from '../data/hiring'
import { salesOpportunities } from '../data/sales'

function formatAmount(amount: number, currency: string) {
  return amount.toLocaleString('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  })
}

interface ClientOverviewProps {
  clientId: string
  editor: boolean
}

export default function ClientOverview({ clientId, editor }: ClientOverviewProps) {
  const clientProjects = projects.filter((project) => project.clientId === clientId)
  const unpaidInvoices = invoices.filter((invoice) => invoice.clientId === clientId && invoice.status !== 'paid')
  const clientHiring = hiringRequests.filter((request) => request.clientId === clientId)
  const clientSales = salesOpportunities.filter((sale) => sale.clientId === clientId)

  return (
    <section className="mt-4" aria-labelledby="overview-heading">
      <h2 id="overview-heading" className="text-lg">Client overview</h2>
      <div className={`mt-3 grid gap-3 ${editor ? '' : 'sm:grid-cols-2 xl:grid-cols-4'}`}>
        <Card padding="p-4">
          <h3 className="text-base">Projects</h3>
          {clientProjects.length === 0 && <p className="mt-2 text-sm text-muted">No projects yet.</p>}
          <ul className="mt-2 space-y-3 text-sm">
            {clientProjects.map((project) => (
              <li key={project.id}>
                <p>{project.title}</p>
                <p className="mt-1 capitalize text-muted">{project.status.replaceAll('_', ' ')}</p>
              </li>
            ))}
          </ul>
        </Card>

        {!editor && <Card padding="p-4">
          <h3 className="text-base">Unpaid invoices</h3>
          {unpaidInvoices.length === 0 && <p className="mt-2 text-sm text-muted">No unpaid invoices.</p>}
          <ul className="mt-2 space-y-3 text-sm">
            {unpaidInvoices.map((invoice) => (
              <li key={invoice.id}>
                <p>{invoice.title}</p>
                <p className="mt-1">{formatAmount(invoice.amount, invoice.currency)}</p>
                <p className="mt-1 text-muted">
                  {invoice.status === 'draft' && 'Draft · Not sent'}
                  {invoice.status === 'sent' && 'Awaiting payment'}
                </p>
              </li>
            ))}
          </ul>
        </Card>}

        {!editor && <Card padding="p-4">
          <h3 className="text-base">Hiring</h3>
          {clientHiring.length === 0 && <p className="mt-2 text-sm text-muted">No hiring requests.</p>}
          <ul className="mt-2 space-y-3 text-sm">
            {clientHiring.map((request) => (
              <li key={request.id}>
                <p>{request.title}</p>
                <p className="mt-1 capitalize text-muted">{request.status.replaceAll('_', ' ')}</p>
              </li>
            ))}
          </ul>
        </Card>}

        {!editor && <Card padding="p-4">
          <h3 className="text-base">Sales</h3>
          {clientSales.length === 0 && <p className="mt-2 text-sm text-muted">No sales opportunities.</p>}
          <ul className="mt-2 space-y-3 text-sm">
            {clientSales.map((sale) => (
              <li key={sale.id}>
                <p>{sale.title}</p>
                <p className="mt-1">{formatAmount(sale.value, sale.currency)}</p>
                <p className="mt-1 capitalize text-muted">{sale.status}</p>
              </li>
            ))}
          </ul>
        </Card>}
      </div>
    </section>
  )
}
