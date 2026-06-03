"use client"
import { useState } from "react"
import { updatePassword } from "./actions"

export default function SecurityForm() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    setLoading(true)
    const form = e.currentTarget
    const fd = new FormData(form)
    const res = await updatePassword(fd)
    if (res?.error) {
      setMessage(res.error)
    } else {
      setMessage("Password berhasil diperbarui!")
      form.reset()
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="widget" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
      <h3 style={{ margin: 0, fontSize: '1.125rem' }}>Keamanan Akun</h3>
      {message && <div style={{ padding: '0.75rem', borderRadius: '8px', backgroundColor: message.includes("berhasil") ? '#d1fae5' : '#fee2e2', color: message.includes("berhasil") ? '#047857' : '#dc2626', fontSize: '0.875rem', fontWeight: 500 }}>{message}</div>}
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>Password Saat Ini</label>
        <input type="password" name="oldPassword" required style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--dash-border)', outline: 'none' }} />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>Password Baru</label>
        <input type="password" name="newPassword" required minLength={6} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--dash-border)', outline: 'none' }} />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>Konfirmasi Password Baru</label>
        <input type="password" name="confirmPassword" required minLength={6} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--dash-border)', outline: 'none' }} />
      </div>
      <button type="submit" disabled={loading} className="btn btn-outline" style={{ alignSelf: 'flex-start', color: '#dc2626', borderColor: '#fca5a5' }}>
        {loading ? "Menyimpan..." : "Ganti Password"}
      </button>
    </form>
  )
}
