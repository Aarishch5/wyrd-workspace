export interface Invoice {
  id: string
  title: string
  clientId: string
  amount: number
  currency: 'INR'
  status: 'draft' | 'sent' | 'paid'
  dueDate: string
  owner: string
  waitingOn: 'client' | 'us' | 'none'
  nextAction: string
}
