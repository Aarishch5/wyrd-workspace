export interface Contact {
  id: string
  name: string
  role: string
  email: string
}

export interface Client {
  id: string
  name: string
  industry: string
  accountManager: string
  contacts: Contact[]
}
