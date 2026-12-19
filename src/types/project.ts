export interface Project {
  id: string
  title: string
  clientId: string
  owner: string
  status: 'planning' | 'in_progress' | 'client_review' | 'blocked' | 'completed'
  priority: 'low' | 'medium' | 'high'
  dueDate: string
  waitingOn: 'client' | 'us' | 'none'
  nextAction: string
}
