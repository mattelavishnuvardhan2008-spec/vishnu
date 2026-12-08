'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SUBJECTS } from '@/lib/constants'

export function Sidebar({ base = '/s' }: { base?: string }) {
  const path = usePathname()
  return (
    <aside className="w-48 shrink-0 border-r border-blue-lighter min-h-[calc(100vh-3rem)] p-3 bg-blue-lightest">
      <nav className="space-y-1">
        {SUBJECTS.map((s) => {
          const isActive = path.includes(`/${s}`)
          return (
            <Link
              key={s}
              href={`${base}/${s}`}
              className={`block rounded-lg px-3 py-2 text-sm font-bold transition ${
                isActive
                  ? 'bg-blue-darkest text-white shadow-sm'
                  : 'text-blue-darkest/80 hover:bg-blue-lighter/40'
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
