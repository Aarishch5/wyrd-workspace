import Sidebar from './components/Sidebar'
import { useState } from 'react'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Clients from './pages/Clients'
import ClientDetails from './pages/ClientDetails'
import Projects from './pages/Projects'
import Finance from './pages/Finance'
import Hiring from './pages/Hiring'
import Sales from './pages/Sales'

export default function App() {
  const [editor, setEditor] = useState(false)

  return (
    <div className="min-h-screen bg-page text-main md:flex">
      <Sidebar editor={editor} onChange={setEditor} />
      <main className="min-w-0 flex-1 px-6 py-8 sm:px-12">
        <Routes>
          <Route path="/projects" element={<Projects />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/clients/:clientId" element={<ClientDetails editor={editor} />} />
          <Route element={editor ? <Navigate to="/projects" replace /> : <Outlet />}>
            <Route path="/" element={<Home />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/hiring" element={<Hiring />} />
            <Route path="/sales" element={<Sales />} />
          </Route>
          <Route path="*" element={<h1 className="text-2xl">Page not found</h1>} />
        </Routes>
      </main>
    </div>
  )
}
