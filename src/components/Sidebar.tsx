import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-border bg-sidebar px-4 py-8 md:flex">
      <p className="px-3 font-serif text-2xl text-main">Wyrd</p>
      <p className="mt-1 px-3 text-sm text-muted">Workspace</p>

      <nav aria-label="Main navigation" className="mt-10">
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
