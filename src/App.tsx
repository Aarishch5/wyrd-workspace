import Sidebar from './components/Sidebar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Clients from './pages/Clients'
import ClientDetails from './pages/ClientDetails'
import Projects from './pages/Projects'
import Finance from './pages/Finance'
import Hiring from './pages/Hiring'
import Sales from './pages/Sales'

export default function App() {
  return (
    <div className="min-h-screen bg-page text-main md:flex">
      <Sidebar />
      <main className="min-w-0 flex-1 px-6 py-8 sm:px-12">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/clients/:clientId" element={<ClientDetails />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/hiring" element={<Hiring />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="*" element={<h1 className="text-2xl">Page not found</h1>} />
        </Routes>
      </main>
    </div>
  )
}
