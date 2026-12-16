'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SUBJECTS } from '@/lib/constants'

export function Sidebar({ base = '/s' }: { base?: string }) {
  const path = usePathname()
  
  return (
    <aside className="w-full md:w-56 shrink-0 md:sticky md:top-12 md:h-[calc(100vh-3rem)] md:overflow-y-auto md:overflow-x-hidden border-b md:border-b-0 md:border-r border-blue-lighter bg-blue-lightest shadow-[2px_0_10px_rgba(0,0,0,0.02)] p-2.5 md:p-4 z-20">
      <h2 className="hidden md:block text-xs font-bold uppercase tracking-wider text-blue-darkest/50 mb-3 px-3">
        Subjects
      </h2>
      <nav className="flex md:flex-col gap-1.5 md:space-y-1.5 overflow-x-auto md:overflow-visible md:pr-1.5 pb-1 md:pb-0">
        {SUBJECTS.map((s) => {
          const isActive = path.includes(`/${s}`)
          return (
            <Link
              key={s}
              href={`${base}/${s}`}
              className={`shrink-0 rounded-lg px-3 py-2 md:py-2.5 text-sm font-bold transition-all duration-200 ${
                isActive
                  ? 'bg-blue-darkest text-white shadow-md md:translate-x-1'
                  : 'text-blue-darkest/80 hover:bg-blue-lighter/50 hover:text-blue-darkest md:hover:translate-x-1'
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
