"use client"

import { useState } from "react"
import RichTextEditor from "@/components/dashboard/RichTextEditor"
import { useRouter } from "next/navigation"
import { createAction } from "./actions"

export default function CreateArticleForm({ categories }: { categories: any[] }) {
  const [content, setContent] = useState("")
  const [loading, setLoading] = useState(false)
  const [thumbnail, setThumbnail] = useState("")
  const router = useRouter()

  const handleUpload = async (e: any) => {
    const file = e.target.files?.[0]
    if (!file) return
    const formData = new FormData()
    formData.append("file", file)
    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData })
      const data = await res.json()
      if (data.url) setThumbnail(data.url)
    } catch (err) {
      alert("Gagal mengunggah thumbnail")
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!content || content === "<p></p>") {
      alert("Konten artikel tidak boleh kosong")
      return
    }

    setLoading(true)
    const formData = new FormData(e.currentTarget)
    formData.append("content", content)
    formData.append("image", thumbnail)
    
    try {
      await createAction(formData)
      router.push("/dashboard/articles")
    } catch (err) {
      alert("Gagal menyimpan artikel. Pastikan semua isian sudah benar.")
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Judul Artikel <span style={{color: 'red'}}>*</span></label>
        <input 
          type="text" 
          name="title" 
          required 
          style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--dash-border)', outline: 'none' }}
          placeholder="Masukkan judul berita yang menarik..."
        />
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Gambar Thumbnail</label>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {thumbnail && (
            <img src={thumbnail} alt="Preview" style={{ width: '120px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '1px solid var(--dash-border)' }} />
          )}
          <div>
            <label className="btn btn-outline" style={{ cursor: 'pointer', display: 'inline-block' }}>
              Pilih Gambar
              <input type="file" accept="image/*" hidden onChange={handleUpload} />
            </label>
            <p style={{ fontSize: '0.75rem', color: 'var(--dash-text-muted)', marginTop: '0.5rem' }}>PNG, JPG, max 5MB. Lanskap (16:9) disarankan.</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Kategori</label>
          <select name="categoryId" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--dash-border)', outline: 'none', backgroundColor: 'white' }}>
            <option value="">-- Kategori Default (Umum) --</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Status Publikasi</label>
          <select name="published" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--dash-border)', outline: 'none', backgroundColor: 'white' }}>
            <option value="false">Draft (Simpan sementara)</option>
            <option value="true">Published (Rilis sekarang)</option>
          </select>
        </div>
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Konten Berita <span style={{color: 'red'}}>*</span></label>
        <RichTextEditor content={content} onChange={setContent} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
        <button type="button" onClick={() => router.back()} className="btn btn-outline">Batal</button>
        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? "Menyimpan..." : "Simpan Artikel"}
        </button>
      </div>
    </form>
  )
}
