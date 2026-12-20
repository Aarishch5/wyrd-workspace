import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import StatusTag from '../components/ui/StatusTag'
import EmptyState from '../components/ui/EmptyState'
import { hiringRequests } from '../data/hiring'
import { clients } from '../data/clients'
import { projects } from '../data/projects'
import { demoDate } from '../data/demo'

export default function Hiring() {
  const sortedRequests = [...hiringRequests].sort((first, second) => {
    if (first.status === 'filled' && second.status !== 'filled') return 1
    if (second.status === 'filled' && first.status !== 'filled') return -1

    return first.dueDate.localeCompare(second.dueDate)
  })

  return (
    <div className="max-w-6xl">
      <h1 className="text-2xl">Hiring</h1>
      {hiringRequests.length === 0 && <EmptyState title="No hiring requests yet." />}

      <ul className="mt-4 grid gap-3 xl:grid-cols-2">
        {sortedRequests.map((request) => {
          const client = clients.find((client) => client.id === request.clientId)
          const project = projects.find((project) => project.id === request.projectId)
          const filled = request.status === 'filled'
          const overdue = !filled && request.dueDate < demoDate
          const dueToday = !filled && request.dueDate === demoDate
          const date = new Date(`${request.dueDate}T00:00:00`).toLocaleDateString('en-IN', {
            dateStyle: 'medium',
          })

          return (
            <li key={request.id} className="grid">
              <Card padding="px-4 py-7">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="text-lg">{request.title}</h2>
                  {request.status === 'open' && <StatusTag tone="info">Open</StatusTag>}
                  {request.status === 'interviewing' && <StatusTag tone="info">Interviewing</StatusTag>}
                  {request.status === 'approval_pending' && <StatusTag tone="warning">Approval pending</StatusTag>}
                  {filled && <StatusTag tone="success">Filled</StatusTag>}
                </div>
                <p className="mt-1 text-sm">
                  {client && <Link to={`/clients/${client.id}`} className="text-accent hover:underline">{client.name}</Link>}
                  {!client && request.clientId}
                </p>
                <p className="mt-1 text-sm text-muted">Project: {project ? project.title : request.projectId}</p>

                <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-muted">Owner</dt>
                    <dd className="mt-1">{request.owner}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Due</dt>
                    <dd className="mt-1">
                      <time dateTime={request.dueDate}>{date}</time>
                      {overdue && <p className="mt-1 text-xs text-danger">Overdue</p>}
                      {dueToday && <p className="mt-1 text-xs text-accent">Due today</p>}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Priority</dt>
                    <dd className="mt-1 capitalize">{request.priority}</dd>
                  </div>
                </dl>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-2 text-sm">
                  {request.waitingOn === 'client' && <StatusTag tone="warning">Waiting on client</StatusTag>}
                  {request.waitingOn === 'us' && <StatusTag tone="info">Waiting on us</StatusTag>}
                  {request.waitingOn === 'none' && <p className="text-muted">No action needed</p>}
                  {request.nextAction && <p>{request.nextAction}</p>}
                </div>
              </Card>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
