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
    <div className="flex pt-12">
      <Sidebar />
      <main className="flex-1 px-6 py-6 max-w-4xl">
        <h1 className="mb-6 text-3xl font-extrabold tracking-tight text-blue-darkest">{subject}</h1>
        {Object.keys(weeks).length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-blue-mid bg-white/50 py-24 text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-darkest">FILES WILL APPEAR WHEN ADMIN UPLOADS</p>
          </div>
        ) : (
          Object.entries(weeks).map(([week, items]) => (
            <section key={week} className="mb-10">
              <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-darkest/70">Week {week}</h2>
              <div className="space-y-4">
                {items.map((s) => (
                  <div key={s.id}>
                    <p className="mb-1 text-sm font-semibold text-blue-darkest">{s.title}</p>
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
