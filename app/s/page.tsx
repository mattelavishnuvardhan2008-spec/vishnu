'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/Sidebar'

export default function VisitorLanding() {
  const [videoEnded, setVideoEnded] = useState(false)

  return (
    <div className="relative pt-12 h-screen overflow-hidden bg-blue-darkest">
      
      {/* Full-screen video below top bar, slightly raised without exposing bottom edge */}
      <video
        src="/intro.mp4"
        autoPlay
        muted
        playsInline
        onEnded={() => setVideoEnded(true)}
        onError={() => setVideoEnded(true)}
        className="fixed top-12 left-0 right-0 bottom-0 w-screen h-[calc(100vh-3rem)] object-cover object-[center_40%] scale-110 -translate-y-4 z-0"
      />

      {/* Sidebar stays on left */}
      <div className="relative z-30">
        <Sidebar />
      </div>

      {/* Dark bottom gradient for text readability */}
      {videoEnded && (
        <div className="fixed inset-x-0 bottom-0 h-56 bg-gradient-to-t from-blue-darkest via-blue-darkest/80 to-transparent z-10 pointer-events-none" />
      )}

      {/* Plain text prompt (no card) */}
      {videoEnded && (
        <div className="fixed inset-x-0 bottom-8 z-20 animate-fadeIn flex flex-col items-center justify-center text-center px-6 w-full pointer-events-none">
          
          <div className="flex items-center justify-center gap-4">
            {/* Animated dashed arrow pointing left */}
            <svg 
              width="64" 
              height="28" 
              viewBox="0 0 64 28" 
              fill="none" 
              className="shrink-0 hidden sm:block"
            >
              <path 
                d="M64 14 L12 14" 
                stroke="#90CAF9" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeDasharray="6 6" 
                className="animate-[dash_2s_linear_infinite]" 
              />
              <path 
                d="M18 7 L8 14 L18 21" 
                stroke="#90CAF9" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>

            <h2 className="text-xl sm:text-3xl font-extrabold uppercase tracking-wider text-white drop-shadow-md">
              Select any subject to copy code
            </h2>
          </div>

          {/* Subtext centered directly below */}
          <p className="mt-2 text-sm sm:text-base font-semibold text-blue-lighter drop-shadow">
            Click ML, OS, CM, DV, or CN on the left sidebar
          </p>

        </div>
      )}

    </div>
  )
}
