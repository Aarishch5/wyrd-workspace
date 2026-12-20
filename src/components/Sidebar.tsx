import { useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  const [open, setOpen] = useState(false)

  return (
    <aside className="border-b border-border bg-sidebar px-4 py-4 md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0 md:overflow-y-auto md:border-r md:border-b-0 md:py-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="px-3 font-serif text-2xl text-main">Wyrd</p>
          <p className="mt-1 px-3 text-sm text-muted">Workspace</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="sidebar-nav"
          className="min-h-11 rounded border border-muted px-3 text-sm md:hidden"
        >
          {open ? 'Close menu' : 'Menu'}
        </button>
      </div>

      <nav
        id="sidebar-nav"
        aria-label="Main navigation"
        className={`${open ? 'block' : 'hidden'} mt-4 md:mt-10 md:block`}
      >
        <ul className="space-y-1 text-base text-muted">
          <li>
            <NavLink to="/" end className="sidebar-link">Home</NavLink>
          </li>
          <li>
            <NavLink to="/projects" className="sidebar-link">Projects</NavLink>
          </li>
          <li>
            <NavLink to="/clients" className="sidebar-link">Clients</NavLink>
          </li>
          <li>
            <NavLink to="/finance" className="sidebar-link">Finance</NavLink>
          </li>
          <li>
            <NavLink to="/hiring" className="sidebar-link">Hiring</NavLink>
          </li>
          <li>
            <NavLink to="/sales" className="sidebar-link">Sales</NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  )
}
