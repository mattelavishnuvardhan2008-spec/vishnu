export const revalidate = 86400;

import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { SUBJECTS, type Subject } from '@/lib/constants'
import { Sidebar } from '@/components/Sidebar'
import { CodeBlock } from '@/components/CodeBlock'
import { WeekNavigator } from '@/components/WeekNavigator'

export default async function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params
  if (!SUBJECTS.includes(subject as Subject)) notFound()

  const supabase = await createClient()
  const { data: snippets } = await supabase
    .from('snippets')
    .select('*')
    .eq('subject', subject)
    .eq('is_published', true)
    .order('week', { ascending: true })

  const weeks = (snippets ?? []).reduce<Record<number, any[]>>((acc, s) => {
    acc[s.week] = acc[s.week] ? [...acc[s.week], s] : [s]
    return acc
  }, {})

  const weekNumbers = Object.keys(weeks).map(Number).sort((a, b) => a - b)

  return (
    <div className="flex flex-col md:flex-row pt-12 min-h-screen">
      <Sidebar />
      
      <main className="flex-1 min-w-0 px-4 py-6 md:px-10 md:py-8 lg:px-12 max-w-5xl">
        <h1 className="mb-6 md:mb-8 text-2xl md:text-4xl font-extrabold tracking-tight text-blue-darkest border-b-2 border-blue-mid pb-2 md:pb-3 inline-block">
          {subject}
        </h1>

        {/* Mobile Week Navigator */}
        {weekNumbers.length > 0 && (
          <div className="md:hidden flex items-center gap-2 overflow-x-auto pb-3 mb-5 border-b border-blue-lighter">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-darkest/60 shrink-0">
              Weeks:
            </span>
            {weekNumbers.map((w) => (
              <a
                key={w}
                href={`#week-${w}`}
                className="shrink-0 px-3 py-1 rounded-full bg-white border border-blue-lighter text-xs font-bold text-blue-darkest hover:bg-blue-lighter/40 transition"
              >
                Week {w}
              </a>
            ))}
          </div>
        )}
        
        {weekNumbers.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-blue-mid bg-white/50 py-24 md:py-32 text-center mt-4 md:mt-6">
            <p className="text-xs md:text-sm font-bold uppercase tracking-widest text-blue-darkest px-4">
              FILES WILL APPEAR WHEN ADMIN UPLOADS
            </p>
          </div>
        ) : (
          weekNumbers.map((week) => (
            <section key={week} id={`week-${week}`} className="mb-12 md:mb-16 scroll-mt-20">
              <h2 className="mb-3 md:mb-4 text-xs md:text-sm font-extrabold uppercase tracking-widest text-blue-darkest/60 flex items-center gap-3">
                <span className="bg-blue-mid text-white px-2 py-1 rounded text-xs">Week {week}</span>
                <span className="h-px bg-blue-lighter flex-1"></span>
              </h2>
              <div className="space-y-5 md:space-y-6">
                {weeks[week].map((s) => (
                  <div key={s.id}>
                    <p className="mb-1.5 md:mb-2 text-sm md:text-base font-bold text-blue-darkest">{s.title}</p>
                    <CodeBlock code={s.code} language={s.language} />
                  </div>
                ))}
              </div>
            </section>
          ))
        )}
      </main>

      <WeekNavigator weeks={weekNumbers} />
    </div>
  )
}
