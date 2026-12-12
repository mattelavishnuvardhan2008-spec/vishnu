import { Sidebar } from '@/components/Sidebar'

export default function VisitorLanding() {
  return (
    <div className="flex pt-12 min-h-screen bg-blue-lightest">
      <Sidebar />
      
      <main className="flex-1 flex items-center justify-center px-6 relative overflow-hidden">
        
        {/* Premium Background Pattern */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0D47A110_1px,transparent_1px),linear-gradient(to_bottom,#0D47A110_1px,transparent_1px)] bg-[size:32px_32px]"></div>
          <div className="absolute inset-0 bg-blue-lightest [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)]"></div>
        </div>

        {/* Main Content Container */}
        <div className="relative z-10 w-full max-w-4xl flex flex-col md:flex-row items-center justify-center gap-12">
          
          {/* Custom Straight Arrow Pointing Left (Hidden on mobile) */}
          <div className="hidden md:flex absolute -left-16 top-1/2 -translate-y-1/2 items-center opacity-80">
            <svg width="100" height="40" viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Dashed line */}
              <path d="M100 20 L15 20" stroke="#0D47A1" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 8" className="animate-[dash_2s_linear_infinite]"/>
              {/* Arrowhead */}
              <path d="M25 10 L10 20 L25 30" stroke="#0D47A1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Glassmorphism Card */}
          <div className="bg-white/60 backdrop-blur-xl border border-white/80 shadow-2xl shadow-blue-darkest/5 rounded-3xl p-10 md:p-14 max-w-xl w-full text-center relative">
            
            <div className="mx-auto w-12 h-12 bg-blue-darkest text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-darkest/20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
            </div>

            {/* Single Line Tagline */}
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-blue-darkest mb-4 whitespace-nowrap">
              Welcome to Class Code
            </h1>
            
            <p className="text-sm md:text-base text-blue-darkest/70 font-medium mb-8 leading-relaxed max-w-sm mx-auto">
              Select a subject from the sidebar to instantly view, copy, and run your lab programs.
            </p>

            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-lightest border border-blue-lighter">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-mid opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-darkest"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-darkest">
                Waiting for selection
              </span>
            </div>

          </div>
        </div>
      </main>
    </div>
  )
}
