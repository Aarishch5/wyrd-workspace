export interface AttentionItem {
  id: string
  title: string
  clientId: string
  module: string
  owner: string
  dueDate: string
  waitingOn: 'client' | 'us' | 'none'
  nextAction: string
}
