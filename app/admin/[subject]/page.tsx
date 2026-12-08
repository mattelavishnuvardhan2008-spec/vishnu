import { createClient } from '@/lib/supabase/server'
import { SUBJECTS, type Subject } from '@/lib/constants'
import { Sidebar } from '@/components/Sidebar'
import { UploadExtract } from '@/components/UploadExtract'
import { notFound } from 'next/navigation'

export default async function AdminSubject({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params
  if (!SUBJECTS.includes(subject as Subject)) notFound()

  const supabase = await createClient()
  const { data: snippets } = await supabase.from('snippets').select('*').eq('subject', subject).order('week', { ascending: true })

  return (
    <div className="flex pt-12">
      <Sidebar base="/admin" />
      <main className="flex-1 max-w-4xl px-6 py-6">
        <h1 className="mb-4 text-xl font-bold text-blue-darkest">{subject} — Admin Upload</h1>
        <UploadExtract subject={subject as Subject} />
        <ul className="mt-8 space-y-2">
          {snippets?.map((s) => (
            <li key={s.id} className="flex items-center justify-between rounded-lg border border-blue-lighter bg-white px-3 py-2 text-sm text-blue-darkest">
              <span>Week {s.week} · {s.title} {!s.is_published && <em className="ml-2 text-xs text-blue-mid">(draft)</em>}</span>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
