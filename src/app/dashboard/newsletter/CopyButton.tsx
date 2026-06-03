"use client"

import { Copy, Check } from "lucide-react"
import { useState } from "react"

export default function CopyButton({ emails }: { emails: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(emails)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button onClick={handleCopy} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      {copied ? <Check size={18} /> : <Copy size={18} />}
      <span>{copied ? "Tersalin!" : "Salin Semua Email"}</span>
    </button>
  )
}
