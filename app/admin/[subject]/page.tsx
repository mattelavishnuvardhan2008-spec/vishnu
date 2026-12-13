import { createClient } from '@/lib/supabase/server'
import { SUBJECTS, type Subject } from '@/lib/constants'
import { Sidebar } from '@/components/Sidebar'
import { UploadExtract } from '@/components/UploadExtract'
import { DeleteButton } from '@/components/DeleteButton'
import { LogoutButton } from '@/components/LogoutButton'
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
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold text-blue-darkest">{subject} — Admin Upload</h1>
          <LogoutButton />
        </div>
        
        <UploadExtract subject={subject as Subject} />
        
        <ul className="mt-8 space-y-2">
          {snippets?.map((s) => (
            <li key={s.id} className="flex items-center justify-between rounded-lg border border-blue-lighter bg-white px-4 py-3 text-sm text-blue-darkest shadow-sm">
              <span className="font-medium">
                Week {s.week} · {s.title} {!s.is_published && <em className="ml-2 text-xs text-blue-mid">(draft)</em>}
              </span>
              <DeleteButton id={s.id} subject={subject} />
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
