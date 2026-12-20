import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import EmptyState from '../components/ui/EmptyState'
import { clients } from '../data/clients'

export default function Clients() {
  return (
    <div className="max-w-6xl">
      <h1 className="text-2xl">Clients</h1>

      {clients.length === 0 && (
        <EmptyState title="No clients yet." />
      )}

      <ul className="mt-6 grid gap-4 xl:grid-cols-2">
        {clients.map((client) => {
          const contact = client.contacts[0]

          return (
            <li key={client.id}>
              <Link to={`/clients/${client.id}`} className="block rounded-lg" aria-label={`View ${client.name}`}>
                <Card>
                  <h2 className="text-xl">{client.name}</h2>
                  <p className="mt-1 text-sm text-muted">{client.industry}</p>

                  <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-muted">Account manager</dt>
                      <dd className="mt-1">{client.accountManager}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">Main contact</dt>
                      <dd className="mt-1">
                        {contact ? (
                          <>
                            <p>{contact.name}</p>
                            <p className="mt-1 text-muted">{contact.role}</p>
                            <p className="mt-1 break-all text-muted">{contact.email}</p>
                          </>
                        ) : (
                          'No contact added'
                        )}
                      </dd>
                    </div>
                  </dl>
                </Card>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
