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
    <div className="min-h-[calc(100vh-3rem)] flex items-center justify-center bg-blue-lightest px-4 pt-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-blue-lighter p-8 space-y-6">
        
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold text-blue-darkest">Class Code</h1>
          <p className="text-sm font-medium text-blue-darkest/70">Upload and share your lab code easily</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-blue-darkest">Admin Email</label>
            <input
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 rounded-lg border border-blue-lighter px-3 py-2 text-sm text-blue-darkest focus:outline-none focus:ring-2 focus:ring-blue-mid"
              required
            />
          </div>
          <div>
            <label className="text-xs font-bold text-blue-darkest">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 rounded-lg border border-blue-lighter px-3 py-2 text-sm text-blue-darkest focus:outline-none focus:ring-2 focus:ring-blue-mid"
              required
            />
          </div>
          
          {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
          
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-darkest py-2.5 text-sm font-semibold text-white hover:bg-blue-darkest/90 transition disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In as Admin'}
          </button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-blue-lighter"></div>
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white px-2 text-blue-darkest/50 font-bold">OR</span>
          </div>
        </div>

        <Link
          href="/s"
          className="block w-full text-center rounded-lg border-2 border-blue-darkest py-2.5 text-sm font-semibold text-blue-darkest hover:bg-blue-lightest transition"
        >
          Continue as Visitor
        </Link>

      </div>
    </div>
  )
}
