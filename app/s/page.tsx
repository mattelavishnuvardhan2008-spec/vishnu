'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/Sidebar'

export default function VisitorLanding() {
  const [videoEnded, setVideoEnded] = useState(false)

  return (
    <div className="flex flex-col md:flex-row pt-12 min-h-[100dvh] bg-blue-lightest md:bg-blue-darkest overflow-hidden">
      <Sidebar />

      <main className="relative flex-1 min-h-[calc(100dvh-7rem)] md:min-h-[calc(100dvh-3rem)] overflow-hidden flex items-center justify-center bg-blue-lightest md:bg-blue-darkest">
        
        {/* Video: contained on phone/tall screens, full-screen centered cover on laptop/desktop */}
        <video
          src="/intro.mp4"
          autoPlay
          muted
          playsInline
          onEnded={() => setVideoEnded(true)}
          onError={() => setVideoEnded(true)}
          className="visitor-video"
        />

        {/* Bottom gradient (desktop only) */}
        {videoEnded && <div className="visitor-gradient" />}

        {/* Prompt */}
        {videoEnded && (
          <div className="visitor-prompt animate-fadeIn">
            <div className="flex items-center justify-center gap-3 md:gap-4">
              <svg
                width="56"
                height="24"
                viewBox="0 0 64 28"
                fill="none"
                className="visitor-prompt-arrow shrink-0 hidden sm:block"
              >
                <path
                  d="M64 14 L12 14"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                  className="animate-[dash_2s_linear_infinite]"
                />
                <path
                  d="M18 7 L8 14 L18 21"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <h2 className="visitor-prompt-title text-lg sm:text-2xl md:text-3xl font-extrabold uppercase tracking-wider">
                Select any subject to copy code
              </h2>
            </div>

            <p className="visitor-prompt-sub mt-1.5 md:mt-2 text-xs sm:text-sm md:text-base font-semibold">
              Click ML, OS, CM, DV, or CN on the left sidebar
            </p>
          </div>
        )}

      </main>
    </div>
  )
}
