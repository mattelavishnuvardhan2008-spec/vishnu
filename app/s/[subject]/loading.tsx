import { Sidebar } from '@/components/Sidebar'

export default function Loading() {
  return (
    <div className="flex pt-12 min-h-screen">
      <Sidebar />
      <main className="flex-1 px-6 py-8 md:px-10 lg:px-12 max-w-5xl animate-pulse">
        <div className="h-10 w-32 bg-blue-lighter/50 rounded-md mb-8"></div>
        
        <div className="mb-16">
          <div className="h-6 w-24 bg-blue-lighter/50 rounded-md mb-4"></div>
          <div className="space-y-6">
            <div>
              <div className="h-5 w-48 bg-blue-lighter/50 rounded-md mb-2"></div>
              <div className="h-64 w-full bg-white rounded-xl border border-blue-lighter"></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
