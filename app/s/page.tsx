'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/Sidebar'

export default function VisitorLanding() {
  const [videoEnded, setVideoEnded] = useState(false)

  return (
    <div className="flex pt-12 min-h-screen bg-blue-lightest">
      <Sidebar />
      
      <main className="flex-1 flex items-center justify-center px-6 py-8 relative overflow-hidden">
        
        {/* Premium Background Pattern */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0D47A110_1px,transparent_1px),linear-gradient(to_bottom,#0D47A110_1px,transparent_1px)] bg-[size:32px_32px]"></div>
          <div className="absolute inset-0 bg-blue-lightest [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)]"></div>
        </div>

        {/* Main Content Container */}
        <div className="relative z-10 w-full max-w-4xl flex flex-col md:flex-row items-center justify-center gap-12">
          
          {/* Straight Dashed Arrow Pointing Left to Sidebar (Hidden on mobile) */}
          <div className="hidden md:flex absolute -left-16 top-1/2 -translate-y-1/2 items-center opacity-80">
            <svg width="100" height="40" viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M100 20 L15 20" 
                stroke="#0D47A1" 
                strokeWidth="4" 
                strokeLinecap="round" 
                strokeDasharray="8 8" 
                className="animate-[dash_2s_linear_infinite]"
              />
              <path 
                d="M25 10 L10 20 L25 30" 
                stroke="#0D47A1" 
                strokeWidth="4" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Welcome Card */}
          <div className="bg-white/80 backdrop-blur-xl border border-white/90 shadow-2xl shadow-blue-darkest/10 rounded-3xl p-6 sm:p-10 max-w-2xl w-full text-center relative">
            
            {/* Header Icon + Title */}
            <div className="flex flex-col items-center mb-5">
              <div className="w-11 h-11 bg-blue-darkest text-white rounded-xl flex items-center justify-center mb-3 shadow-md shadow-blue-darkest/20">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
              </div>

              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-blue-darkest">
                Welcome to Class Code
              </h1>
            </div>

            {/* Video Container */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-blue-lighter bg-blue-darkest shadow-inner mb-5 aspect-video">
              <video
                src="/intro.mp4"
                autoPlay
                muted
                playsInline
                onEnded={() => setVideoEnded(true)}
                onError={() => setVideoEnded(true)} // fallback if video fails to load
                className="w-full h-full object-cover"
              />
            </div>

            {/* Text that appears only after the video ends */}
            {videoEnded && (
              <div className="animate-fadeIn">
                <p className="text-sm md:text-base text-blue-darkest/70 font-medium mb-5 leading-relaxed max-w-md mx-auto">
                  Select a subject from the sidebar to instantly view, copy, and run your lab programs.
                </p>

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
            )}

          </div>
        </div>
      </main>
    </div>
  )
}
