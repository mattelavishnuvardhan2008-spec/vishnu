'use client'

export function WeekNavigator({ weeks }: { weeks: number[] }) {
  if (!weeks || weeks.length === 0) return null

  return (
    <aside className="hidden md:block w-40 lg:w-48 shrink-0 sticky top-12 h-[calc(100vh-3rem)] overflow-y-auto p-4 border-l border-blue-lighter bg-blue-lightest">
      <h2 className="text-xs font-bold uppercase tracking-wider text-blue-darkest/50 mb-4 px-3">
        Jump to Week
      </h2>
      <nav className="space-y-1">
        {weeks.map((w) => (
          <a 
            key={w} 
            href={`#week-${w}`} 
            className="block px-3 py-2 text-sm font-bold text-blue-darkest/70 hover:text-blue-darkest hover:bg-blue-lighter/50 rounded-md transition-all duration-200 hover:translate-x-1"
          >
            Week {w}
          </a>
        ))}
      </nav>
    </aside>
  )
}
