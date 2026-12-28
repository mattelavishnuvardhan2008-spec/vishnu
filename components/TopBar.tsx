'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function TopBar() {
  const pathname = usePathname()
  
  // Hide the home button if we are on the login page (the root '/')
  const isLoginPage = pathname === '/'

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-12 flex items-center px-4 sm:px-6 border-b border-blue-darkest bg-blue-darkest shadow-md">
      
      {/* Left Side: Chrome-style Home Button (Hidden on Login Page) */}
      <div className="flex items-center w-9 h-9">
        {!isLoginPage && (
          <Link 
            href="/s" 
            className="flex items-center justify-center w-9 h-9 rounded-full text-blue-lighter hover:text-white hover:bg-white/10 transition-all duration-200"
            aria-label="Home"
          >
            <HomeIcon className="w-[18px] h-[18px]" />
          </Link>
        )}
      </div>

      {/* Center: Updated Message */}
      <span className="absolute left-1/2 -translate-x-1/2 text-sm font-bold tracking-widest text-blue-lighter whitespace-nowrap">
        made by CSE-D students
      </span>

    </header>
  )
}

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
      <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
  )
}
