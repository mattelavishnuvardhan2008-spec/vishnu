import { Sidebar } from '@/components/Sidebar'

export default function VisitorLanding() {
  return (
    <div className="flex pt-12 min-h-screen bg-blue-lightest">
      <Sidebar />
      
      <main className="flex-1 flex flex-col items-center justify-center px-6 relative overflow-hidden">
        
        {/* Subtle background pattern (Dot grid) */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#0D47A1 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
          
          {/* Animated Arrow (Hidden on mobile) */}
          <div className="hidden md:flex items-center justify-center w-20 h-20 rounded-full bg-blue-lighter/30 text-blue-darkest animate-[pulse_2s_ease-in-out_infinite]">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="translate-x-1">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </div>

          {/* Text Content */}
          <div className="text-center md:text-left flex flex-col items-center md:items-start">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-blue-darkest mb-2 leading-tight">
              Select any subject
            </h1>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-widest text-blue-mid uppercase mb-6">
              to copy code
            </h2>
            
            {/* Helpful Tip Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-lighter shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-blue-mid animate-ping"></span>
              <span className="text-sm font-semibold text-blue-darkest/80">
                Tip: Click a subject on the left sidebar
              </span>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}
