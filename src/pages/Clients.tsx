import Card from '../components/ui/Card'
import { clients } from '../data/clients'

export default function Clients() {
  return (
    <div className="max-w-6xl">
      <h1 className="text-2xl">Clients</h1>

      {clients.length === 0 && (
        <p className="mt-4 text-muted">No clients yet.</p>
      )}

      <ul className="mt-6 grid gap-4 xl:grid-cols-2">
        {clients.map((client) => {
          const contact = client.contacts[0]

          return (
            <li key={client.id}>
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
                          <a
                            href={`mailto:${contact.email}`}
                            className="mt-1 inline-block break-all text-accent underline underline-offset-2"
                          >
                            {contact.email}
                          </a>
                        </>
                      ) : (
                        'No contact added'
                      )}
                    </dd>
                  </div>
                </dl>
              </Card>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
