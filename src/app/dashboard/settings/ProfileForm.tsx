"use client"
import { useState } from "react"
import { updateProfile } from "./actions"

export default function ProfileForm({ user }: { user: any }) {
  const [loading, setLoading] = useState(false)
  const [avatar, setAvatar] = useState(user.image || "")

  const handleUpload = async (e: any) => {
    const file = e.target.files?.[0]
    if (!file) return
    const formData = new FormData()
    formData.append("file", file)
    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData })
      const data = await res.json()
      if (data.url) setAvatar(data.url)
    } catch (err) {
      alert("Gagal mengunggah foto profil")
    }
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    setLoading(true)
    const fd = new FormData(e.currentTarget)
    fd.append("image", avatar)
    
    try {
      await updateProfile(fd)
      alert("Profil berhasil diperbarui!")
    } catch (error: any) {
      alert(error.message || "Gagal memperbarui profil")
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="widget" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <h3 style={{ margin: 0, fontSize: '1.125rem' }}>Informasi Profil Pribadi</h3>
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <img src={avatar || `https://ui-avatars.com/api/?name=${user.name || "Anon"}`} alt="Avatar" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--dash-brand-light)', padding: '2px' }} />
        <div>
          <label className="btn btn-outline btn-small" style={{ cursor: 'pointer' }}>
            Ubah Foto Profil
            <input type="file" accept="image/*" hidden onChange={handleUpload} />
          </label>
          <p style={{ fontSize: '0.75rem', color: 'var(--dash-text-muted)', marginTop: '0.5rem' }}>PNG, JPG, GIF max 5MB.</p>
        </div>
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>Nama Lengkap</label>
        <input type="text" name="name" defaultValue={user.name} required style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--dash-border)', outline: 'none' }} />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>Username</label>
        <input type="text" name="username" defaultValue={user.username || ""} placeholder="Tanpa spasi, misal: aldin24" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--dash-border)', outline: 'none' }} />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>Biodata Singkat (Bio)</label>
        <textarea name="bio" defaultValue={user.bio || ""} placeholder="Tuliskan bio singkat yang akan ditampilkan di halaman profil publik Anda..." rows={4} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--dash-border)', outline: 'none' }}></textarea>
      </div>
      <button type="submit" disabled={loading} className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>{loading ? "Menyimpan..." : "Simpan Perubahan Profil"}</button>
    </form>
  )
}
