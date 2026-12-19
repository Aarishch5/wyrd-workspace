export interface HiringRequest {
  id: string
  title: string
  clientId: string
  projectId: string
  owner: string
  status: 'open' | 'interviewing' | 'approval_pending' | 'filled'
  priority: 'low' | 'medium' | 'high'
  dueDate: string
  waitingOn: 'client' | 'us' | 'none'
  nextAction: string
}
