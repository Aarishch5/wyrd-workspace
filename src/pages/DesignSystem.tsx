import { useState } from 'react'
import Alert from '../components/ui/Alert'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import EmptyState from '../components/ui/EmptyState'
import Input from '../components/ui/Input'
import StatusTag from '../components/ui/StatusTag'
import TableRow from '../components/ui/TableRow'
import Tabs from '../components/ui/Tabs'

const colours = [
  { name: 'Page', value: '#f4f1e6', className: 'bg-page' },
  { name: 'Surface', value: '#fffdf7', className: 'bg-surface' },
  { name: 'Sidebar', value: '#ebe7d9', className: 'bg-sidebar' },
  { name: 'Border', value: '#ddd8c8', className: 'bg-border' },
  { name: 'Text', value: '#23211c', className: 'bg-main' },
  { name: 'Muted text', value: '#57534a', className: 'bg-muted' },
  { name: 'Accent', value: '#92551d', className: 'bg-accent' },
  { name: 'Information', value: '#2d5879', className: 'bg-info' },
  { name: 'Warning', value: '#7a4b13', className: 'bg-warning' },
  { name: 'Danger', value: '#a52c23', className: 'bg-danger' },
  { name: 'Success', value: '#3e6230', className: 'bg-success' },
  { name: 'Information background', value: '#e4eef6', className: 'bg-info-bg' },
  { name: 'Warning background', value: '#fff0cf', className: 'bg-warning-bg' },
  { name: 'Danger background', value: '#fbe7e3', className: 'bg-danger-bg' },
  { name: 'Success background', value: '#e6eedf', className: 'bg-success-bg' },
]

export default function DesignSystem() {
  const [name, setName] = useState('Acme Studios')
  const [saved, setSaved] = useState(false)

  return (
    <div className="max-w-6xl space-y-8">
      <header>
        <h1 className="text-2xl">Design system</h1>
        <p className="mt-2 text-sm text-muted">The colours, type, spacing and components used throughout Wyrd.</p>
      </header>

      <section aria-labelledby="colours-heading">
        <h2 id="colours-heading" className="text-xl">Colours</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
          {colours.map((colour) => (
            <li key={colour.name}>
              <div className={`h-14 rounded border border-border ${colour.className}`} />
              <p className="mt-2 text-sm">{colour.name}</p>
              <p className="text-xs text-muted">{colour.value}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="type-heading">
        <h2 id="type-heading" className="text-xl">Type scale</h2>
        <Card>
          <div className="space-y-3">
            <p className="font-serif text-2xl">Page title · Georgia · 24px</p>
            <p className="font-serif text-xl">Section heading · Georgia · 20px</p>
            <p className="font-serif text-lg">Card heading · Georgia · 18px</p>
            <p className="text-base">Body text · System sans-serif · 16px</p>
            <p className="text-sm">Labels and details · System sans-serif · 14px</p>
            <p className="text-xs">Status and supporting text · System sans-serif · 12px</p>
          </div>
        </Card>
      </section>

      <section aria-labelledby="spacing-heading">
        <h2 id="spacing-heading" className="text-xl">Spacing</h2>
        <p className="mt-2 text-sm text-muted">A 4px base, with smaller gaps inside components and larger gaps between sections.</p>
        <ul className="mt-4 flex flex-wrap items-end gap-6">
          {[4, 8, 12, 16, 20, 24, 28, 32, 48].map((space) => (
            <li key={space}>
              <div className="w-8 rounded bg-accent" style={{ height: space }} />
              <p className="mt-2 text-xs text-muted">{space}px</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="components-heading">
        <h2 id="components-heading" className="text-xl">Core components</h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <Card>
            <h3 className="text-lg">Button</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button onClick={() => setSaved(true)}>Save example</Button>
              <Button disabled>Disabled</Button>
            </div>
            <p role="status" className="mt-2 text-sm text-muted">{saved ? 'Example saved.' : 'Use for an action on the current page.'}</p>
          </Card>
          <Card>
            <h3 className="mb-3 text-lg">Input</h3>
            <Input id="example-name" label="Client name" value={name} onChange={setName} placeholder="Enter a client name" />
          </Card>
          <Card>
            <h3 className="text-lg">Status tag</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              <StatusTag tone="info">Waiting on us</StatusTag>
              <StatusTag tone="warning">Waiting on client</StatusTag>
              <StatusTag tone="danger">Blocked</StatusTag>
              <StatusTag tone="success">Completed</StatusTag>
            </div>
          </Card>
          <Card>
            <h3 className="text-lg">Card</h3>
            <p className="mt-2 text-sm text-muted">A shared surface for related information. Padding can be adjusted for compact summaries.</p>
            <dl className="mt-3">
              <Card compact><dt className="text-sm text-muted">Pending actions</dt><dd className="text-2xl font-semibold">5</dd></Card>
            </dl>
          </Card>
          <Card>
            <h3 className="text-lg">Table row</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Example project row</caption>
                <thead><tr className="border-b border-border text-muted"><th scope="col" className="px-3 py-2 font-medium">Project</th><th scope="col" className="px-3 py-2 font-medium">Status</th></tr></thead>
                <tbody><TableRow><th scope="row" className="font-normal">Launch film</th><td><StatusTag tone="info">In progress</StatusTag></td></TableRow></tbody>
              </table>
            </div>
          </Card>
          <Card>
            <h3 className="mb-3 text-lg">Tabs</h3>
            <Tabs label="Example tabs" items={[
              { id: 'overview', label: 'Overview', content: <p className="text-sm">A summary of the client’s work.</p> },
              { id: 'actions', label: 'Pending actions', content: <p className="text-sm">Confirm the revised delivery date.</p> },
            ]} />
            <p className="mt-3 text-xs text-muted">Use Left/Right arrows, Home or End to switch tabs with the keyboard.</p>
          </Card>
          <Card>
            <h3 className="text-lg">Empty state</h3>
            <EmptyState title="No items match." description="Try clearing the search or changing the filters.">
              <Button onClick={() => setName('')}>Clear example input</Button>
            </EmptyState>
          </Card>
          <Card>
            <h3 className="mb-3 text-lg">Alert</h3>
            <Alert title="Client call in 10 minutes">Review the latest message and pending actions.</Alert>
          </Card>
        </div>
      </section>
    </div>
  )
}
