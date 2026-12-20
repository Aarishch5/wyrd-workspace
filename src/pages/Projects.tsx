import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import StatusTag from '../components/ui/StatusTag'
import EmptyState from '../components/ui/EmptyState'
import { projects } from '../data/projects'
import { clients } from '../data/clients'
import { demoDate } from '../data/demo'

const statusNames = {
  planning: 'Planning',
  in_progress: 'In progress',
  client_review: 'Client review',
  blocked: 'Blocked',
  completed: 'Completed',
}

export default function Projects() {
  const sortedProjects = [...projects].sort((first, second) => {
    const firstCompleted = first.status === 'completed'
    const secondCompleted = second.status === 'completed'

    if (firstCompleted && !secondCompleted) return 1
    if (secondCompleted && !firstCompleted) return -1

    return first.dueDate.localeCompare(second.dueDate)
  })

  return (
    <div className="max-w-6xl">
      <h1 className="text-2xl">Projects</h1>
      {projects.length === 0 && <EmptyState title="No projects yet." />}

      <ul className="mt-4 grid gap-3 xl:grid-cols-2">
        {sortedProjects.map((project) => {
          const client = clients.find((client) => client.id === project.clientId)
          const completed = project.status === 'completed'
          const overdue = !completed && project.dueDate < demoDate
          const dueToday = !completed && project.dueDate === demoDate
          const date = new Date(`${project.dueDate}T00:00:00`).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })

          let tone: 'info' | 'warning' | 'danger' | 'success' = 'info'
          if (project.status === 'client_review') tone = 'warning'
          if (project.status === 'blocked') tone = 'danger'
          if (completed) tone = 'success'

          return (
            <li key={project.id} className="grid">
              <Card padding="px-4 py-7">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="text-lg">{project.title}</h2>
                  <StatusTag tone={tone}>{statusNames[project.status]}</StatusTag>
                </div>
                <p className="mt-1 text-sm">
                  {client && <Link to={`/clients/${client.id}`} className="text-accent hover:underline">{client.name}</Link>}
                  {!client && project.clientId}
                </p>

                <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-muted">Owner</dt>
                    <dd className="mt-1">{project.owner}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Due</dt>
                    <dd className="mt-1">
                      <time dateTime={project.dueDate}>{date}</time>
                      {overdue && (
                        <p className="mt-1 text-xs text-danger">Overdue</p>
                      )}
                      {dueToday && (
                        <p className="mt-1 text-xs text-accent">Due today</p>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Priority</dt>
                    <dd className="mt-1 capitalize">{project.priority}</dd>
                  </div>
                </dl>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-2 text-sm">
                  {project.waitingOn === 'client' && <StatusTag tone="warning">Waiting on client</StatusTag>}
                  {project.waitingOn === 'us' && <StatusTag tone="info">Waiting on us</StatusTag>}
                  {project.waitingOn === 'none' && <p className="text-muted">No action needed</p>}
                  {project.nextAction && <p>{project.nextAction}</p>}
                </div>
              </Card>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
