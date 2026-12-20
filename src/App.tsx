import Sidebar from './components/Sidebar'

export default function App() {
  return (
    <div className="min-h-screen bg-page text-main md:flex">
      <Sidebar />
      <main className="min-w-0 flex-1 px-6 py-12 sm:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Wyrd Workspace
          </p>
          <h1 className="mt-4 text-xl font-normal tracking-tight sm:text-2xl">
            Five apps. One home.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Projects, Clients, Finance, Hiring and Sales in one shared workspace.
          </p>
        </div>
      </main>
    </div>
  )
}
