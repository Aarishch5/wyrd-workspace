import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Card from '../components/ui/Card'
import { clients } from '../data/clients'
import { clientMessages } from '../data/messages'
import { demoTimeZone } from '../data/demo'

export default function ClientDetails() {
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
    <div className="max-w-4xl">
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
          {!latestMessage && <p className="mt-3 text-sm text-muted">No messages yet.</p>}
        </Card>
      </section>

      <dl className="mt-6 grid gap-5 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted">Account manager</dt>
          <dd className="mt-1">{client.accountManager}</dd>
        </div>
        <div>
          <dt className="text-muted">Main contact</dt>
          <dd className="mt-1">
            {contact && (
              <>
                <p>{contact.name}</p>
                <p className="mt-1 text-muted">{contact.role}</p>
                <a href={`mailto:${contact.email}`} className="mt-1 inline-block break-all text-accent underline underline-offset-2">
                  {contact.email}
                </a>
              </>
            )}
            {!contact && 'No contact added'}
          </dd>
        </div>
      </dl>
    </div>
  )
}
