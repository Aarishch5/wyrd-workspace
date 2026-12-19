export interface SalesOpportunity {
  id: string
  title: string
  clientId: string
  owner: string
  value: number
  currency: 'INR'
  status: 'lead' | 'proposal' | 'negotiation' | 'won' | 'lost'
  priority: 'low' | 'medium' | 'high'
  dueDate: string
  waitingOn: 'client' | 'us' | 'none'
  nextAction: string
}
