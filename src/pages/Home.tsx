import { useState } from 'react'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import AttentionList from '../components/AttentionList'
import { demoDate, demoNow, demoTimeZone } from '../data/demo'
import { projects } from '../data/projects'
import { invoices } from '../data/invoices'
import { hiringRequests } from '../data/hiring'
import { salesOpportunities } from '../data/sales'
import { clients } from '../data/clients'

export default function Home() {
  const [search, setSearch] = useState('')

  const allItems = [
    ...projects.map((project) => ({ ...project, module: 'Projects' })),
    ...invoices.map((invoice) => ({ ...invoice, module: 'Finance' })),
    ...hiringRequests.map((request) => ({ ...request, module: 'Hiring' })),
    ...salesOpportunities.map((sale) => ({ ...sale, module: 'Sales' })),
  ]

  const closedStatuses = ['completed', 'paid', 'filled', 'won', 'lost']
  const activeItems = allItems.filter((item) => !closedStatuses.includes(item.status))

  const searchText = search.trim().toLowerCase()
  const visibleItems = activeItems.filter((item) => {
    if (item.title.toLowerCase().includes(searchText)) {
      return true
    }

    const client = clients.find((client) => client.id === item.clientId)
    if (client) {
      return client.name.toLowerCase().includes(searchText)
    }

    return false
  })

  const noResults = searchText !== '' && visibleItems.length === 0

  const overdue = visibleItems.filter((item) => item.dueDate < demoDate).length
  const waitingOnUs = visibleItems.filter((item) => item.waitingOn === 'us').length
  const waitingOnClient = visibleItems.filter((item) => item.waitingOn === 'client').length
  const dueToday = visibleItems.filter((item) => item.dueDate === demoDate).length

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
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="items-heading" className="text-xl">Pending Works</h2>
          <div className="w-full sm:w-72">
            <Input
              id="item-search"
              label="Search items"
              hideLabel
              type="search"
              value={search}
              onChange={setSearch}
              placeholder="Search by title or client"
            />
          </div>
        </div>
        {noResults && (
          <p role="status" className="mt-4 text-muted">No items match your search. Try another title or client name.</p>
        )}
        {!noResults && <AttentionList items={visibleItems} />}
      </section>
    </div>
  )
}
