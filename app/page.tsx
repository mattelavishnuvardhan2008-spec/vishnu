'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function LandingPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/admin/ML')
      router.refresh()
    }
  }

  return (
    <div className="min-h-[calc(100dvh-3rem)] flex items-center justify-center bg-blue-lightest px-4 pt-12 relative overflow-hidden">
      
      {/* Background Grid + Soft Radial Blue Glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0D47A110_1px,transparent_1px),linear-gradient(to_bottom,#0D47A110_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        <div className="absolute inset-0 bg-blue-lightest [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-blue-mid/20 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-md rounded-3xl shadow-[0_24px_48px_-12px_rgba(13,71,161,0.18)] border border-blue-lighter p-7 sm:p-9 space-y-6">
        
        {/* Header & Logo */}
        <div className="text-center space-y-2.5">
          <div className="mx-auto w-12 h-12 bg-blue-darkest text-white rounded-xl flex items-center justify-center mb-1 shadow-md shadow-blue-darkest/25">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-blue-darkest tracking-tight">Class Code</h1>
          <p className="text-sm font-medium text-blue-darkest/65">
            Copy-ready lab code for ML, OS, CM, DV &amp; CN
          </p>
        </div>

        {/* Admin Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-blue-darkest ml-1">Admin Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-blue-darkest/40">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <input
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-blue-lighter bg-blue-lightest/50 text-sm text-blue-darkest focus:outline-none focus:ring-2 focus:ring-blue-mid focus:bg-white transition-all"
                required
              />
            </div>
          </div>
          
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-blue-darkest ml-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-blue-darkest/40">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-blue-lighter bg-blue-lightest/50 text-sm text-blue-darkest focus:outline-none focus:ring-2 focus:ring-blue-mid focus:bg-white transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-blue-darkest/40 hover:text-blue-darkest transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                )}
              </button>
            </div>
          </div>
          
          {error && <p className="text-xs text-red-500 font-medium ml-1">{error}</p>}
          
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-darkest py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-darkest/20 hover:bg-blue-darkest/90 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-1"
          >
            {loading ? 'Signing in...' : 'Sign In as Admin'}
          </button>
        </form>

        {/* Compact Divider */}
        <div className="relative flex items-center py-0.5">
          <div className="flex-grow border-t border-blue-lighter"></div>
          <span className="flex-shrink-0 mx-3 text-[11px] font-bold text-blue-darkest/40 uppercase tracking-wider">Or</span>
          <div className="flex-grow border-t border-blue-lighter"></div>
        </div>

        {/* Visitor Section */}
        <div className="space-y-2">
          <Link
            href="/s"
            className="group flex items-center justify-center gap-2 w-full text-center rounded-xl bg-blue-lightest border border-blue-lighter py-2.5 text-sm font-bold text-blue-darkest hover:bg-blue-lighter/60 transition-all"
          >
            <span>Continue as Visitor</span>
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
          <p className="text-center text-[11px] font-medium text-blue-darkest/55">
            No login required for classmates
          </p>
        </div>

      </div>
    </div>
  )
}
