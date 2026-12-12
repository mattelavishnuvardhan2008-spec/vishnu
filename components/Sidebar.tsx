'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SUBJECTS } from '@/lib/constants'

export function Sidebar({ base = '/s' }: { base?: string }) {
  const path = usePathname()
  
  return (
    <aside className="w-56 shrink-0 sticky top-12 h-[calc(100vh-3rem)] overflow-y-auto border-r border-blue-lighter bg-blue-lightest shadow-[2px_0_10px_rgba(0,0,0,0.02)] p-4">
      <h2 className="text-xs font-bold uppercase tracking-wider text-blue-darkest/50 mb-3 px-3">Subjects</h2>
      <nav className="space-y-1.5">
        {SUBJECTS.map((s) => {
          const isActive = path.includes(`/${s}`)
          return (
            <Link
              key={s}
              href={`${base}/${s}`}
              className={`block rounded-lg px-3 py-2.5 text-sm font-bold transition-all duration-200 ${
                isActive
                  ? 'bg-blue-darkest text-white shadow-md translate-x-1'
                  : 'text-blue-darkest/80 hover:bg-blue-lighter/50 hover:text-blue-darkest hover:translate-x-1'
              }`}
            >
              {s}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
