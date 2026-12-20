import Sidebar from './components/Sidebar'
import { useState } from 'react'
import { Link, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Clients from './pages/Clients'
import ClientDetails from './pages/ClientDetails'
import Projects from './pages/Projects'
import Finance from './pages/Finance'
import Hiring from './pages/Hiring'
import Sales from './pages/Sales'
import DesignSystem from './pages/DesignSystem'

export default function App() {
  const [editor, setEditor] = useState(false)

  return (
    <div className="min-h-screen bg-page text-main md:flex">
      <a
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-surface focus:p-3"
      >Skip to content</a>
      <Sidebar editor={editor} onChange={setEditor} />
      <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 px-6 py-8 sm:px-12 focus:outline-none">
        <Routes>
          <Route path="/design-system" element={<DesignSystem />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/clients/:clientId" element={<ClientDetails editor={editor} />} />
          <Route element={editor ? <Navigate to="/projects" replace /> : <Outlet />}>
            <Route path="/" element={<Home />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/hiring" element={<Hiring />} />
            <Route path="/sales" element={<Sales />} />
          </Route>
          <Route path="*" element={<div><h1 className="text-2xl">Page not found</h1><Link to={editor ? '/projects' : '/'} className="mt-4 inline-block text-accent underline">Back to workspace</Link></div>} />
        </Routes>
      </main>
    </div>
  )
}
