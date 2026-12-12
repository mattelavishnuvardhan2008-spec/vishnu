export const dynamic = 'force-dynamic'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { SUBJECTS, type Subject } from '@/lib/constants'
import { Sidebar } from '@/components/Sidebar'
import { CodeBlock } from '@/components/CodeBlock'

export default async function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params
  if (!SUBJECTS.includes(subject as Subject)) notFound()

  const supabase = await createClient()
  const { data: snippets } = await supabase.from('snippets').select('*').eq('subject', subject).eq('is_published', true).order('week', { ascending: true })

 const weeks = (snippets ?? []).reduce<Record<number, any[]>>((acc, s) => {
      acc[s.week] = acc[s.week] ? [...acc[s.week], s] : [s]
      return acc
  }, {})

  return (
    <div className="flex pt-12 min-h-screen">
      <Sidebar />
      
      <main className="flex-1 px-6 py-8 md:px-10 lg:px-12 max-w-5xl">
        <h1 className="mb-8 text-3xl md:text-4xl font-extrabold tracking-tight text-blue-darkest border-b-2 border-blue-mid pb-3 inline-block">
          {subject}
        </h1>
        
        {Object.keys(weeks).length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-blue-mid bg-white/50 py-32 text-center mt-6">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-darkest">FILES WILL APPEAR WHEN ADMIN UPLOADS</p>
          </div>
        ) : (
          Object.entries(weeks).map(([week, items]) => (
            <section key={week} className="mb-12">
              <h2 className="mb-4 text-sm font-extrabold uppercase tracking-widest text-blue-darkest/60 flex items-center gap-3">
                <span className="bg-blue-mid text-white px-2 py-1 rounded text-xs">Week {week}</span>
                <span className="h-px bg-blue-lighter flex-1"></span>
              </h2>
              <div className="space-y-6">
                {items.map((s) => (
                  <div key={s.id}>
                    <p className="mb-2 text-base font-bold text-blue-darkest">{s.title}</p>
                    <CodeBlock code={s.code} language={s.language} />
                  </div>
                ))}
              </div>
            </section>
          ))
        )}
      </main>
    </div>
  )
}
