'use client'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function DeleteButton({ id, subject }: { id: string, subject: string }) {
  const [busy, setBusy] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this code?')) return
    setBusy(true)
    
    const { error } = await supabase.from('snippets').delete().eq('id', id)
    
    if (!error) {
      // CLEAR CACHE SO VISITORS SEE THE DELETION INSTANTLY
      await fetch('/api/revalidate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: `/s/${subject}` }),
      })
    }
    
    setBusy(false)
    router.refresh()
  }

  return (
    <button 
      onClick={handleDelete} 
      disabled={busy}
      className="text-red-600 hover:text-white hover:bg-red-600 border border-red-600 text-xs font-bold px-3 py-1.5 rounded transition"
    >
      {busy ? 'Deleting...' : 'Delete'}
    </button>
  )
}
