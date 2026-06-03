"use client"

import { Search } from "lucide-react"
import { useRouter } from "next/navigation"

export default function SearchInput() {
  const router = useRouter()

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const q = formData.get("q") as string
    
    if (q && q.trim()) {
      router.push(`/?q=${encodeURIComponent(q.trim())}`)
    } else {
      router.push(`/`)
    }
  }

  return (
    <form className="nav-search" onSubmit={handleSearch}>
      <input type="text" name="q" placeholder="Cari berita..." />
      <button type="submit" style={{ background: 'none', border: 'none', padding: 0, display: 'flex', cursor: 'pointer' }}>
        <Search size={16} color="rgba(255,255,255,0.7)" />
      </button>
    </form>
  )
}
