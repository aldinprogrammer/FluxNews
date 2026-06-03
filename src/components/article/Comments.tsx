"use client"

import { useState } from "react"
import { addComment } from "@/app/article/[slug]/actions"
import { User } from "lucide-react"

type CommentType = {
  id: string;
  guestName: string | null;
  content: string;
  createdAt: Date;
}

export default function Comments({ 
  articleId, 
  slug, 
  initialComments 
}: { 
  articleId: string, 
  slug: string, 
  initialComments: CommentType[] 
}) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")
    
    const formData = new FormData(e.currentTarget)
    formData.append("articleId", articleId)
    formData.append("slug", slug)

    try {
      await addComment(formData)
      // Reset form
      ;(e.target as HTMLFormElement).reset()
    } catch (err: any) {
      setError(err.message || "Gagal mengirim komentar")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="comments-section" style={{ marginTop: '4rem' }}>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Komentar ({initialComments.length})</h3>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem', backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: '12px' }}>
        <h4 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Tinggalkan Komentar</h4>
        {error && <div style={{ color: 'red', fontSize: '0.875rem' }}>{error}</div>}
        
        <div>
          <input 
            type="text" 
            name="name" 
            placeholder="Nama Anda" 
            required
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--color-border)', outline: 'none' }}
          />
        </div>
        <div>
          <textarea 
            name="content" 
            placeholder="Tulis pendapat Anda di sini..." 
            rows={4}
            required
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--color-border)', outline: 'none', resize: 'vertical' }}
          ></textarea>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" disabled={loading} className="btn btn-primary">
            {loading ? "Mengirim..." : "Kirim Komentar"}
          </button>
        </div>
      </form>

      <div className="comments-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {initialComments.length === 0 ? (
          <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '2rem' }}>Belum ada komentar. Jadilah yang pertama berkomentar!</p>
        ) : (
          initialComments.map(comment => (
            <div key={comment.id} style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1.5rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af', flexShrink: 0 }}>
                <User size={20} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                  <span style={{ fontWeight: 600 }}>{comment.guestName || "Anonim"}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                    {new Date(comment.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p style={{ color: '#374151', lineHeight: 1.6 }}>{comment.content}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
