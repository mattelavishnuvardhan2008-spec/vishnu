'use client'

import { useEffect, useRef, useState } from 'react'
import { codeToHtml } from 'shiki'
import { LANGUAGE_LABELS } from '@/lib/constants'

export function CodeBlock({ code, language = 'plaintext', filename }: { code: string, language?: string, filename?: string }) {
  const [html, setHtml] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    let cancelled = false
    codeToHtml(code, { lang: language as any, theme: 'github-dark' }).then((result) => {
      if (!cancelled) setHtml(result)
    })
    return () => { cancelled = true }
  }, [code, language])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code.replace(/\n$/, ''))
      setCopied(true)
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = code
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const label = LANGUAGE_LABELS[language] ?? language

  return (
    <div className="group relative my-4 overflow-hidden rounded-xl border border-blue-darkest bg-blue-darkest shadow-md">
      <div className="flex items-center justify-between border-b border-white/10 bg-black/20 px-4 py-2">
        <span className="font-mono text-xs font-medium tracking-wide text-blue-lighter">
          {filename ?? label}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-blue-lighter transition hover:bg-white/10 hover:text-white active:scale-95"
        >
          {copied ? (
            <><CheckIcon /><span className="text-blue-mid font-semibold">Copied</span></>
          ) : (
            <><CopyIcon /><span>Copy</span></>
          )}
        </button>
      </div>
      <div
        className="overflow-x-auto p-4 text-sm leading-relaxed [&_pre]:!bg-transparent [&_code]:font-mono"
        dangerouslySetInnerHTML={{ __html: html || `<pre class="text-white">${escapeHtml(code)}</pre>` }}
      />
    </div>
  )
}

function CopyIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
}
function CheckIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
}
function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
