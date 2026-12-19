import type { Client } from '../types/client'

export const clients: Client[] = [
  {
    id: 'CL001',
    name: 'Acme Studios',
    industry: 'Entertainment',
    accountManager: 'Riya Shah',
    contacts: [
      {
        id: 'CT001',
        name: 'Maya Patel',
        role: 'Marketing Manager',
        email: 'maya@acme.example',
      },
    ],
  },
  {
    id: 'CL002',
    name: 'Northstar Coffee',
    industry: 'Food and Beverage',
    accountManager: 'Riya Shah',
    contacts: [
      {
        id: 'CT002',
        name: 'Arjun Mehta',
        role: 'Brand Manager',
        email: 'arjun@northstar.example',
      },
    ],
  },
  {
    id: 'CL003',
    name: 'Bloom Living',
    industry: 'Home and Furniture',
    accountManager: 'Kabir Rao',
    contacts: [
      {
        id: 'CT003',
        name: 'Neha Kapoor',
        role: 'Creative Director',
        email: 'neha@bloom.example',
      },
    ],
  },
  {
    id: 'CL004',
    name: 'Orbit Fitness',
    industry: 'Health and Fitness',
    accountManager: 'Kabir Rao',
    contacts: [
      {
        id: 'CT004',
        name: 'Daniel Lee',
        role: 'Marketing Lead',
        email: 'daniel@orbit.example',
      },
    ],
  },
  {
    id: 'CL005',
    name: 'Cedar Travel',
    industry: 'Travel',
    accountManager: 'Riya Shah',
    contacts: [
      {
        id: 'CT005',
        name: 'Sara Khan',
        role: 'Content Manager',
        email: 'sara@cedar.example',
      },
    ],
  },
]
