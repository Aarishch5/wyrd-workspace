import { Link } from 'react-router-dom'
import Alert from './ui/Alert'
import { calls } from '../data/calls'
import { clients } from '../data/clients'
import { demoNow, demoTimeZone } from '../data/demo'

export default function CallReminder({ clientId }: { clientId?: string }) {
  const upcomingCalls = calls.filter((call) => {
    if (clientId && call.clientId !== clientId) return false
    return new Date(call.startsAt).getTime() >= new Date(demoNow).getTime()
  })
  upcomingCalls.sort((a, b) => a.startsAt.localeCompare(b.startsAt))
  const call = upcomingCalls[0]
  if (!call) return null

  const client = clients.find((client) => client.id === call.clientId)
  if (!client) return null

  const minutes = Math.ceil((new Date(call.startsAt).getTime() - new Date(demoNow).getTime()) / 60000)
  const time = new Date(call.startsAt).toLocaleTimeString('en-IN', {
    hour: 'numeric', minute: '2-digit', timeZone: demoTimeZone, timeZoneName: 'short',
  })

  return (
    <Alert title={`${client.name} call in ${minutes} minutes · ${time}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p>{call.title}</p>
        {!clientId && <Link to={`/clients/${client.id}`} className="font-medium underline underline-offset-2">Prepare for call</Link>}
      </div>
    </Alert>
  )
}
