'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function LandingPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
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
    <div className="min-h-[calc(100vh-3rem)] flex items-center justify-center bg-blue-lightest px-4 pt-12 relative overflow-hidden">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0D47A110_1px,transparent_1px),linear-gradient(to_bottom,#0D47A110_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        <div className="absolute inset-0 bg-blue-lightest [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)]"></div>
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-[0_20px_40px_-15px_rgba(13,71,161,0.1)] border border-blue-lighter p-8 sm:p-10 space-y-8">
        
        {/* Header & Logo */}
        <div className="text-center space-y-3">
          <div className="mx-auto w-12 h-12 bg-blue-darkest text-white rounded-xl flex items-center justify-center mb-2 shadow-md shadow-blue-darkest/20">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-blue-darkest tracking-tight">Class Code</h1>
          <p className="text-sm font-medium text-blue-darkest/60">Upload and share your lab code easily</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-blue-darkest ml-1">Admin Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-blue-darkest/40">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <input
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-blue-lighter bg-blue-lightest/50 text-sm text-blue-darkest focus:outline-none focus:ring-2 focus:ring-blue-mid focus:bg-white transition-all"
                required
              />
            </div>
          </div>
          
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-blue-darkest ml-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-blue-darkest/40">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-blue-lighter bg-blue-lightest/50 text-sm text-blue-darkest focus:outline-none focus:ring-2 focus:ring-blue-mid focus:bg-white transition-all"
                required
              />
            </div>
          </div>
          
          {error && <p className="text-xs text-red-500 font-medium ml-1">{error}</p>}
          
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-darkest py-3 text-sm font-bold text-white shadow-lg shadow-blue-darkest/20 hover:bg-blue-darkest/90 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-2"
          >
            {loading ? 'Signing in...' : 'Sign In as Admin'}
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-blue-lighter"></div>
          <span className="flex-shrink-0 mx-4 text-xs font-bold text-blue-darkest/40 uppercase">Or</span>
          <div className="flex-grow border-t border-blue-lighter"></div>
        </div>

        {/* Visitor Button (Softer, less competing) */}
        <Link
          href="/s"
          className="block w-full text-center rounded-xl bg-blue-lightest border border-blue-lighter py-3 text-sm font-bold text-blue-darkest hover:bg-blue-lighter/50 hover:text-blue-darkest transition-all"
        >
          Continue as Visitor
        </Link>

      </div>
    </div>
  )
}
