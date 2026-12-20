import { useState } from 'react'
import { NavLink } from 'react-router-dom'

interface SidebarProps {
  editor: boolean
  onChange: (editor: boolean) => void
}

export default function Sidebar({ editor, onChange }: SidebarProps) {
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
        <div className="mb-5 px-3">
          <label htmlFor="workspace-view" className="mb-2 block text-sm text-muted">View as</label>
          <div className="relative">
            <select
              id="workspace-view"
              value={editor ? 'editor' : 'manager'}
              onChange={(event) => onChange(event.target.value === 'editor')}
              className="w-full appearance-none rounded border border-muted bg-surface py-2 pr-9 pl-3 text-sm focus:border-accent focus-visible:outline-none"
            >
              <option value="manager">Manager</option>
              <option value="editor">Editor</option>
            </select>
            <span className="filter-arrow" aria-hidden="true" />
          </div>
        </div>
        <ul className="space-y-1 text-base text-muted">
          {!editor && <li>
            <NavLink to="/" end className="sidebar-link">Home</NavLink>
          </li>}
          <li>
            <NavLink to="/projects" className="sidebar-link">Projects</NavLink>
          </li>
          <li>
            <NavLink to="/clients" className="sidebar-link">Clients</NavLink>
          </li>
          {!editor && (
            <>
              <li>
                <NavLink to="/finance" className="sidebar-link">Finance</NavLink>
              </li>
              <li>
                <NavLink to="/hiring" className="sidebar-link">Hiring</NavLink>
              </li>
              <li>
                <NavLink to="/sales" className="sidebar-link">Sales</NavLink>
              </li>
            </>
          )}
        </ul>
        <div className="mt-8 border-t border-border pt-4 text-sm">
          <NavLink to="/design-system" className="sidebar-link">Design system</NavLink>
        </div>
      </nav>
    </aside>
  )
}
