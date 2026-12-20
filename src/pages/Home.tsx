import Card from '../components/ui/Card'
import AttentionList from '../components/AttentionList'
import { demoDate, demoNow, demoTimeZone } from '../data/demo'
import { projects } from '../data/projects'
import { invoices } from '../data/invoices'
import { hiringRequests } from '../data/hiring'
import { salesOpportunities } from '../data/sales'

export default function Home() {
  const allItems = [
    ...projects.map((project) => ({ ...project, module: 'Projects' })),
    ...invoices.map((invoice) => ({ ...invoice, module: 'Finance' })),
    ...hiringRequests.map((request) => ({ ...request, module: 'Hiring' })),
    ...salesOpportunities.map((sale) => ({ ...sale, module: 'Sales' })),
  ]

  const closedStatuses = ['completed', 'paid', 'filled', 'won', 'lost']
  const activeItems = allItems.filter((item) => !closedStatuses.includes(item.status))

  const overdue = activeItems.filter((item) => item.dueDate < demoDate).length
  const waitingOnUs = activeItems.filter((item) => item.waitingOn === 'us').length
  const waitingOnClient = activeItems.filter((item) => item.waitingOn === 'client').length
  const dueToday = activeItems.filter((item) => item.dueDate === demoDate).length

  const date = new Date(demoNow).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: demoTimeZone,
  })

  return (
    <div className="max-w-6xl xl:flex xl:h-[calc(100dvh-6rem)] xl:min-h-[32rem] xl:flex-col">
      <h1 className="shrink-0 text-2xl">Home</h1>
      <p className="mt-2 shrink-0 text-sm text-muted">
        <time dateTime={demoDate}>{date}</time>
      </p>

      <section aria-labelledby="attention-heading" className="mt-8 shrink-0">
        <h2 id="attention-heading" className="text-xl">What needs attention</h2>
        <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card>
            <dt className="text-sm text-muted">Overdue</dt>
            <dd className="mt-2 text-3xl font-semibold">{overdue}</dd>
          </Card>
          <Card>
            <dt className="text-sm text-muted">Waiting on us</dt>
            <dd className="mt-2 text-3xl font-semibold">{waitingOnUs}</dd>
          </Card>
          <Card>
            <dt className="text-sm text-muted">Waiting on client</dt>
            <dd className="mt-2 text-3xl font-semibold">{waitingOnClient}</dd>
          </Card>
          <Card>
            <dt className="text-sm text-muted">Due today</dt>
            <dd className="mt-2 text-3xl font-semibold">{dueToday}</dd>
          </Card>
        </dl>
      </section>

      <section aria-labelledby="items-heading" className="mt-8 xl:flex xl:min-h-0 xl:flex-1 xl:flex-col">
        <h2 id="items-heading" className="shrink-0 text-xl">Open items</h2>
        <AttentionList items={activeItems} />
      </section>
    </div>
  )
}
