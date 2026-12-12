import { Sidebar } from '@/components/Sidebar'

export default function VisitorLanding() {
  return (
    <div className="flex pt-12 min-h-screen bg-blue-lightest">
      <Sidebar />
      
      <main className="flex-1 flex flex-col items-center justify-center px-6 relative overflow-hidden">
        
        {/* Subtle background pattern (Dot grid) */}
        <div 
          className="absolute inset-0 z-0 opacity-[0.15] pointer-events-none" 
          style={{ 
            backgroundImage: 'radial-gradient(#0D47A1 1px, transparent 1px)', 
            backgroundSize: '24px 24px' 
          }}
        />

        {/* Symmetric Centered Container */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
          
          {/* Animated Arrow pointing left */}
          <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-blue-lighter flex items-center justify-center text-blue-mid animate-[float_3s_ease-in-out_infinite]">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="-translate-x-1">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </div>

          {/* Typography */}
          <div className="space-y-3">
            <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tight text-blue-darkest">
              Select any subject
            </h1>
            <p className="text-xl md:text-2xl font-bold uppercase tracking-[0.25em] text-blue-mid">
              to copy code
            </p>
          </div>

          {/* Professional Tip Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/70 backdrop-blur-md border border-blue-lighter shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-mid opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-darkest"></span>
            </span>
            <span className="text-sm font-semibold text-blue-darkest/80 tracking-wide">
              Click a subject on the left sidebar
            </span>
          </div>

        </div>
      </main>
    </div>
  )
}
