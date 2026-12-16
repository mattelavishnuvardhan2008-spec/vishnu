'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/Sidebar'

export default function VisitorLanding() {
  const [videoEnded, setVideoEnded] = useState(false)

  return (
    <div className="flex pt-12 h-screen overflow-hidden bg-blue-darkest">
      <Sidebar />
      
      {/* Full Grid Area Video Container */}
      <main className="flex-1 relative h-[calc(100vh-3rem)] overflow-hidden flex items-center justify-center">
        
        {/* Full-bleed Video */}
        <video
          src="/intro.mp4"
          autoPlay
          muted
          playsInline
          onEnded={() => setVideoEnded(true)}
          onError={() => setVideoEnded(true)}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* Subtle gradient at bottom for text readability */}
        {videoEnded && (
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-blue-darkest/90 via-blue-darkest/40 to-transparent z-10 pointer-events-none" />
        )}

        {/* Prompt that appears after the video stops on the logo */}
        {videoEnded && (
          <div className="relative z-20 animate-fadeIn flex flex-col items-center gap-4 px-6 text-center mt-auto mb-8 sm:mb-12">
            
            <div className="flex items-center gap-5 bg-white/90 backdrop-blur-md border border-white/80 shadow-2xl rounded-2xl px-6 py-4">
              
              {/* Dashed Arrow Pointing Left to Sidebar */}
              <svg 
                width="72" 
                height="32" 
                viewBox="0 0 72 32" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0 hidden sm:block"
              >
                <path 
                  d="M72 16 L12 16" 
                  stroke="#0D47A1" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                  strokeDasharray="7 7" 
                  className="animate-[dash_2s_linear_infinite]"
                />
                <path 
                  d="M20 8 L8 16 L20 24" 
                  stroke="#0D47A1" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>

              <div className="text-left">
                <h2 className="text-base sm:text-xl font-extrabold uppercase tracking-wider text-blue-darkest">
                  Select any subject to copy code
                </h2>
                <p className="text-xs font-semibold text-blue-darkest/70 mt-0.5">
                  Click ML, OS, CM, DV, or CN on the left sidebar
                </p>
              </div>

            </div>

          </div>
        )}

      </main>
    </div>
  )
}
