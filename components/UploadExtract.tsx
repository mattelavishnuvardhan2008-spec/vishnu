'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Subject } from '@/lib/constants'
import { useRouter } from 'next/navigation'

export function UploadExtract({ subject }: { subject: Subject }) {
  const [text, setText] = useState('')
  const [week, setWeek] = useState(1)
  const [title, setTitle] = useState('')
  const [language, setLanguage] = useState('python')
  const [file, setFile] = useState<File | null>(null)
  const [busy, setBusy] = useState(false)
  
  const supabase = createClient()
  const router = useRouter()

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    setFile(f)
    setBusy(true)
    
    try {
      if (f.type === 'application/pdf') {
        const pdfjs = await import('pdfjs-dist')
        
        // 1. Fetch the worker file as plain text from CDN
        const workerUrl = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`
        const response = await fetch(workerUrl)
        const workerText = await response.text()
        
        // 2. Create a Blob URL to bypass strict MIME-type/CORS restrictions
        const blob = new Blob([workerText], { type: 'application/javascript' })
        pdfjs.GlobalWorkerOptions.workerSrc = URL.createObjectURL(blob)
        
        const buf = await f.arrayBuffer()
        const pdf = await pdfjs.getDocument({ data: buf }).promise
        
        let out = ''
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i)
          const content = await page.getTextContent()
          
          let lastY = -1
          let pageText = ''

          // Loop to detect line breaks using Y-coordinates
          for (const item of content.items) {
            if (!('str' in item)) continue
            const y = item.transform[5] // Y coordinate
            const str = item.str

            // If the Y coordinate changes, we moved to a new line
            if (lastY !== -1 && Math.abs(y - lastY) > 2) {
              pageText += '\n'
            } else if (pageText.length > 0 && !pageText.endsWith('\n')) {
              pageText += ' '
            }

            pageText += str
            lastY = y
          }
          out += pageText + '\n\n'
        }
        setText(out)
      } else {
        // OCR for images (PNG/JPG)
        const { createWorker } = await import('tesseract.js')
        const worker = await createWorker('eng')
        const { data: { text } } = await worker.recognize(f)
        await worker.terminate()
        setText(text)
      }
    } catch (error: any) {
      console.error("Extraction error:", error)
      
      if (error.name === 'PasswordException') {
        alert("This PDF is password-protected. Please unlock it and try again.")
      } else if (error.name === 'InvalidPDFException') {
        alert("This file is not a valid PDF or is corrupted.")
      } else {
        alert(`Error extracting text: ${error.message || "Unknown error"}`)
      }
    } finally {
      setBusy(false)
    }
  }

  async function save(publish: boolean) {
    if (!text.trim() || !title.trim()) {
      alert("Please provide a title and ensure there is code/text to save.")
      return
    }
    setBusy(true)
    let original_file_url: string | null = null

    if (file) {
      const path = `${subject}/${Date.now()}-${file.name}`
      const { error: upErr } = await supabase.storage.from('originals').upload(path, file)
      if (!upErr) original_file_url = path
    }

    const { error } = await supabase.from('snippets').insert({
      subject, week, title, language, code: text, original_file_url, is_published: publish,
    })
    
    setBusy(false)
    
    if (error) {
      alert("Error saving to database: " + error.message)
    } else { 
      setText('')
      setTitle('')
      setFile(null)
      router.refresh()
      alert("Saved successfully!")
    }
  }

  return (
    <div className="space-y-4 rounded-xl border border-blue-lighter bg-white p-6 shadow-sm">
      <input 
        type="file" 
        accept=".pdf,.png,.jpg,.jpeg" 
        onChange={handleFile} 
        className="text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-blue-lighter/30 file:px-4 file:py-2 file:text-blue-darkest file:font-semibold hover:file:bg-blue-lighter/50" 
      />
      
      <p className="text-xs font-medium text-blue-mid">
        OCR may misread code — review the extracted text before publishing.
      </p>
      
      {busy && <p className="text-xs text-blue-darkest animate-pulse">Processing/Extracting… Please wait</p>}
      
      <textarea 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Extracted text will appear here…" 
        className="h-64 w-full rounded-lg border border-blue-lighter bg-blue-lightest/30 p-3 font-mono text-xs text-blue-darkest focus:outline-none focus:ring-2 focus:ring-blue-mid" 
      />
      
      <div className="flex gap-2">
        <input 
          type="number" 
          min={1} 
          value={week} 
          onChange={(e) => setWeek(+e.target.value)} 
          className="w-20 rounded-lg border border-blue-lighter px-3 py-2 text-sm text-blue-darkest focus:outline-none focus:ring-2 focus:ring-blue-mid" 
        />
        <input 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          className="flex-1 rounded-lg border border-blue-lighter px-3 py-2 text-sm text-blue-darkest focus:outline-none focus:ring-2 focus:ring-blue-mid" 
          placeholder="Title (e.g. Week 1 Pandas)" 
        />
        <select 
          value={language} 
          onChange={(e) => setLanguage(e.target.value)} 
          className="rounded-lg border border-blue-lighter px-3 py-2 text-sm text-blue-darkest focus:outline-none focus:ring-2 focus:ring-blue-mid"
        >
          {['python','c','cpp','java','javascript','typescript','sql','bash','plaintext'].map(l => <option key={l}>{l}</option>)}
        </select>
      </div>
      
      <div className="flex gap-2 pt-2">
        <button 
          onClick={() => save(false)} 
          disabled={busy} 
          className="rounded-lg border border-blue-darkest px-4 py-2 text-sm font-semibold text-blue-darkest hover:bg-blue-lightest disabled:opacity-50"
        >
          Save draft
        </button>
        <button 
          onClick={() => save(true)} 
          disabled={busy} 
          className="rounded-lg bg-blue-darkest px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-darkest/90 disabled:opacity-50"
        >
          Publish
        </button>
      </div>
    </div>
  )
}
