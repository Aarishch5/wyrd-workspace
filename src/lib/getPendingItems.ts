import { projects } from '../data/projects.ts'
import { invoices } from '../data/invoices.ts'
import { hiringRequests } from '../data/hiring.ts'
import { salesOpportunities } from '../data/sales.ts'
import type { AttentionItem } from '../types/attention.ts'

export function getPendingItems(): AttentionItem[] {
  const pendingItems: AttentionItem[] = []

  for (const project of projects) {
    if (project.status !== 'completed') {
      pendingItems.push({ ...project, module: 'Projects' })
    }
  }

  for (const invoice of invoices) {
    if (invoice.status !== 'paid') {
      pendingItems.push({ ...invoice, module: 'Finance' })
    }
  }

  for (const request of hiringRequests) {
    if (request.status !== 'filled') {
      pendingItems.push({ ...request, module: 'Hiring' })
    }
  }

  for (const sale of salesOpportunities) {
    if (sale.status !== 'won' && sale.status !== 'lost') {
      pendingItems.push({ ...sale, module: 'Sales' })
    }
  }

  return pendingItems
}
