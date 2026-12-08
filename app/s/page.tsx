import { Sidebar } from '@/components/Sidebar'

export default function VisitorLanding() {
  return (
    <div className="flex pt-12">
      <Sidebar />
      <main className="flex-1 flex flex-col items-center justify-center px-6 max-w-4xl min-h-[calc(100vh-3rem)]">
        <div className="flex items-center gap-6 text-blue-darkest animate-pulse">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-widest text-center">
            Select any subject<br/>to copy code
          </h1>
        </div>
      </main>
    </div>
  )
}
