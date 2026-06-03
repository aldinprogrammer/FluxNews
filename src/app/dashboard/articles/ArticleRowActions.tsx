"use client"
import { Edit, Trash2 } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { deleteArticle } from "./actions"

export default function ArticleRowActions({ articleId }: { articleId: string }) {
  const [loading, setLoading] = useState(false)

  const handleDelete = async () => {
    if (!confirm("Apakah Anda yakin ingin menghapus artikel ini? Tindakan ini tidak dapat dibatalkan.")) return;
    
    setLoading(true)
    const res = await deleteArticle(articleId)
    if (res?.error) {
      alert(res.error)
    }
    setLoading(false)
  }

  return (
    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
      <Link 
        href={`/dashboard/articles/edit/${articleId}`} 
        className="icon-btn" 
        style={{ width: '32px', height: '32px', color: 'var(--dash-text-muted)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
      >
        <Edit size={16} />
      </Link>
      <button 
        onClick={handleDelete} 
        disabled={loading}
        className="icon-btn" 
        style={{ width: '32px', height: '32px', color: '#ef4444', opacity: loading ? 0.5 : 1, border: 'none', cursor: 'pointer', backgroundColor: 'transparent' }}
      >
        <Trash2 size={16} />
      </button>
    </div>
  )
}
