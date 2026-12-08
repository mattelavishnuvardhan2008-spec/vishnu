'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setError(error.message); return }
    router.push('/admin/ML')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-32 max-w-sm space-y-4 rounded-2xl border border-blue-lighter bg-white p-8 shadow-md">
      <h1 className="text-xl font-bold text-blue-darkest">Admin Login</h1>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-blue-lighter px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-mid" required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-lg border border-blue-lighter px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-mid" required />
      {error && <p className="text-xs text-red-500">{error}</p>}
      <button className="w-full rounded-lg bg-blue-darkest py-2 text-sm font-medium text-white hover:bg-blue-darkest/90">Sign in</button>
    </form>
  )
}
