import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Card from '../components/ui/Card'
import WaitingList from '../components/WaitingList'
import ClientOverview from '../components/ClientOverview'
import CallReminder from '../components/CallReminder'
import Tabs from '../components/ui/Tabs'
import EmptyState from '../components/ui/EmptyState'
import { getPendingItems } from '../lib/getPendingItems'
import { clients } from '../data/clients'
import { clientMessages } from '../data/messages'
import { demoTimeZone } from '../data/demo'

export default function ClientDetails({ editor }: { editor: boolean }) {
  const { clientId } = useParams()
  const client = clients.find((client) => client.id === clientId)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [clientId])

  if (!client) {
    return (
      <div>
        <h1 className="text-2xl">Client not found</h1>
        <Link to="/clients" className="mt-4 inline-block text-accent underline">Back to Clients</Link>
      </div>
    )
  }

  const contact = client.contacts[0]
  const pendingItems = getPendingItems().filter((item) => {
    if (item.clientId !== client.id) return false
    if (editor && item.module !== 'Projects') return false
    return true
  })
  const waitingOnClient = pendingItems.filter((item) => item.waitingOn === 'client')
  const waitingOnUs = pendingItems.filter((item) => item.waitingOn === 'us')

  const messages = clientMessages.filter((message) => message.clientId === client.id)
  messages.sort((first, second) =>
    new Date(second.sentAt).getTime() - new Date(first.sentAt).getTime(),
  )
  const latestMessage = messages[0]

  let senderName = 'Unknown contact'
  let messageDate = ''

  if (latestMessage) {
    const sender = client.contacts.find((contact) => contact.id === latestMessage.contactId)
    if (sender) senderName = sender.name

    messageDate = new Date(latestMessage.sentAt).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZone: demoTimeZone,
      timeZoneName: 'short',
    })
  }

  return (
    <div className="max-w-6xl">
      <Link to="/clients" className="text-sm text-accent underline underline-offset-2">Back to Clients</Link>
      <h1 className="mt-4 text-2xl">{client.name}</h1>
      <p className="mt-1 text-sm text-muted">{client.industry}</p>

      <section aria-labelledby="message-heading" className="mt-5">
        <Card>
          <h2 id="message-heading" className="text-lg">Latest client message</h2>
          {latestMessage && (
            <>
              <blockquote className="mt-3 leading-6">{latestMessage.text}</blockquote>
              <p className="mt-3 text-sm text-muted">
                {senderName} · <time dateTime={latestMessage.sentAt}>{messageDate}</time>
              </p>
            </>
          )}
          {!latestMessage && <EmptyState title="No messages yet." />}
        </Card>
      </section>

      <dl className="grid gap-4 border-b border-border py-4 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-muted">Account manager</dt>
          <dd className="mt-1">{client.accountManager}</dd>
        </div>
        <div>
          <dt className="text-muted">Main contact</dt>
          <dd className="mt-1">
            {contact && <span>{contact.name} <span className="text-muted">· {contact.role}</span></span>}
            {!contact && 'No contact added'}
          </dd>
        </div>
        <div>
          <dt className="text-muted">Email</dt>
          <dd className="mt-1">
            {contact && (
              <a href={`mailto:${contact.email}`} className="break-all text-accent hover:underline">
                {contact.email}
              </a>
            )}
            {!contact && 'No email added'}
          </dd>
        </div>
      </dl>

      <div className="mt-4"><CallReminder clientId={client.id} /></div>

      <div className="mt-4">
        <Tabs
          key={`${client.id}-${editor}`}
          label="Client details"
          items={[
            {
              id: 'actions',
              label: `Pending actions (${pendingItems.length})`,
              content: (
                <div className="grid gap-4 lg:grid-cols-2">
                  <WaitingList title="Waiting on client" items={waitingOnClient} emptyMessage="Nothing is waiting on this client." />
                  <WaitingList title="Waiting on us" items={waitingOnUs} emptyMessage="Our team has no pending actions for this client." />
                </div>
              ),
            },
            {
              id: 'overview',
              label: 'Client overview',
              content: <ClientOverview clientId={client.id} editor={editor} />,
            },
          ]}
        />
      </div>
    </div>
  )
}
