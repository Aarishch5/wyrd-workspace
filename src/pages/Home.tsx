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
  const [module, setModule] = useState('all')
  const [waitingOn, setWaitingOn] = useState('all')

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
    if (module !== 'all' && item.module !== module) {
      return false
    }

    if (waitingOn !== 'all' && item.waitingOn !== waitingOn) {
      return false
    }

    if (item.title.toLowerCase().includes(searchText)) {
      return true
    }

    const client = clients.find((client) => client.id === item.clientId)
    if (client) {
      return client.name.toLowerCase().includes(searchText)
    }

    return false
  })

  const hasFilters = searchText !== '' || module !== 'all' || waitingOn !== 'all'
  const noResults = hasFilters && visibleItems.length === 0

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
    <div className="max-w-6xl xl:flex xl:h-[calc(100dvh-4rem)] xl:min-h-[32rem] xl:flex-col">
      <h1 className="shrink-0 text-2xl">Home</h1>
      <p className="mt-2 shrink-0 text-sm text-muted">
        <time dateTime={demoDate}>{date}</time>
      </p>

      <section aria-labelledby="attention-heading" className="mt-6 shrink-0">
        <h2 id="attention-heading" className="text-xl">What needs attention</h2>
        <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card compact>
            <dt className="text-sm text-muted">Overdue</dt>
            <dd className="text-2xl font-semibold">{overdue}</dd>
          </Card>
          <Card compact>
            <dt className="text-sm text-muted">Waiting on us</dt>
            <dd className="text-2xl font-semibold">{waitingOnUs}</dd>
          </Card>
          <Card compact>
            <dt className="text-sm text-muted">Waiting on client</dt>
            <dd className="text-2xl font-semibold">{waitingOnClient}</dd>
          </Card>
          <Card compact>
            <dt className="text-sm text-muted">Due today</dt>
            <dd className="text-2xl font-semibold">{dueToday}</dd>
          </Card>
        </dl>
      </section>

      <section aria-labelledby="items-heading" className="mt-6 xl:flex xl:min-h-0 xl:flex-1 xl:flex-col">
        <div className="flex shrink-0 flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <h2 id="items-heading" className="text-xl">Pending Works</h2>
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="module-filter" className="sr-only">Module</label>
            <div className="relative">
              <select
                id="module-filter"
                value={module}
                onChange={(event) => setModule(event.target.value)}
                className="rounded border border-muted bg-surface appearance-none py-2 pl-3 pr-9 text-sm focus:border-accent focus-visible:outline-none"
              >
                <option value="all">All modules</option>
                <option value="Projects">Projects</option>
                <option value="Finance">Finance</option>
                <option value="Hiring">Hiring</option>
                <option value="Sales">Sales</option>
              </select>
              <span className="filter-arrow" aria-hidden="true" />
            </div>
            <label htmlFor="waiting-filter" className="sr-only">Waiting on</label>
            <div className="relative">
              <select
                id="waiting-filter"
                value={waitingOn}
                onChange={(event) => setWaitingOn(event.target.value)}
                className="rounded border border-muted bg-surface appearance-none py-2 pl-3 pr-9 text-sm focus:border-accent focus-visible:outline-none"
              >
                <option value="all">Waiting on: All</option>
                <option value="us">Waiting on us</option>
                <option value="client">Waiting on client</option>
              </select>
              <span className="filter-arrow" aria-hidden="true" />
            </div>
            <div className="w-full sm:w-64">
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
        </div>
        {noResults && (
          <p role="status" className="mt-4 text-muted">No items match. Try changing your search or filters.</p>
        )}
        {!noResults && <AttentionList items={visibleItems} />}
      </section>
    </div>
  )
}
