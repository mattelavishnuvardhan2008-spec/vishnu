'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/Sidebar'

export default function VisitorLanding() {
  const [videoEnded, setVideoEnded] = useState(false)

  return (
    <div className="flex flex-col md:flex-row pt-12 h-[100dvh] overflow-hidden bg-blue-lightest md:bg-blue-darkest">
      <Sidebar />

      <main className="relative flex-1 overflow-hidden flex items-center justify-center bg-blue-lightest md:bg-blue-darkest">
        
        {/* Video: clean contain on phone, full-bleed cover on laptop/desktop */}
        <video
          src="/intro.mp4"
          autoPlay
          muted
          playsInline
          onEnded={() => setVideoEnded(true)}
          onError={() => setVideoEnded(true)}
          className="w-full h-full object-contain md:absolute md:inset-0 md:w-full md:h-full md:object-cover md:object-[center_40%] md:scale-[1.04]"
        />

        {/* Bottom gradient on desktop/tablet */}
        {videoEnded && (
          <div className="hidden md:block absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-blue-darkest via-blue-darkest/85 to-transparent z-10 pointer-events-none" />
        )}

        {/* Prompt text */}
        {videoEnded && (
          <div className="absolute inset-x-0 bottom-6 md:bottom-14 z-20 animate-fadeIn flex flex-col items-center justify-center text-center px-4 w-full pointer-events-none">
            
            <div className="flex items-center justify-center gap-3 md:gap-4">
              <svg 
                width="56" 
                height="24" 
                viewBox="0 0 64 28" 
                fill="none" 
                className="shrink-0 hidden sm:block"
              >
                <path 
                  d="M64 14 L12 14" 
                  stroke="currentColor" 
                  strokeWidth="3" 
                  strokeLinecap="round" 
                  strokeDasharray="6 6" 
                  className="animate-[dash_2s_linear_infinite] text-blue-darkest md:text-blue-lighter" 
                />
                <path 
                  d="M18 7 L8 14 L18 21" 
                  stroke="currentColor" 
                  strokeWidth="3" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="text-blue-darkest md:text-blue-lighter"
                />
              </svg>

              <h2 className="text-lg sm:text-2xl md:text-3xl font-extrabold uppercase tracking-wider text-blue-darkest md:text-white md:drop-shadow-md">
                Select any subject to copy code
              </h2>
            </div>

            <p className="mt-1.5 md:mt-2 text-xs sm:text-sm md:text-base font-semibold text-blue-darkest/75 md:text-blue-lighter md:drop-shadow">
              Click ML, OS, CM, DV, or CN on the sidebar
            </p>

          </div>
        )}

      </main>
    </div>
  )
}
