"use client"
import { useState } from "react"
import { sendMessage, markMessageRead } from "@/app/dashboard/actions"

export default function InboxClient({ received, sent, colleagues }: any) {
  const [tab, setTab] = useState("inbox")
  const [loading, setLoading] = useState(false)

  return (
    <div className="inbox-wrapper" style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
      <div className="inbox-sidebar" style={{ width: '250px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <button 
          onClick={() => setTab("compose")}
          style={{ padding: '1rem', background: 'var(--dash-brand)', color: 'white', borderRadius: '8px', border: 'none', fontWeight: 600, cursor: 'pointer', marginBottom: '1rem', transition: '0.2s' }}
        >
          + Tulis Pesan Baru
        </button>
        <button 
          onClick={() => setTab("inbox")} 
          style={{ padding: '1rem', textAlign: 'left', background: tab === "inbox" ? 'var(--dash-surface)' : 'transparent', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: tab === "inbox" ? 600 : 400 }}
        >
          Kotak Masuk ({received.filter((m:any) => !m.read).length})
        </button>
        <button 
          onClick={() => setTab("sent")} 
          style={{ padding: '1rem', textAlign: 'left', background: tab === "sent" ? 'var(--dash-surface)' : 'transparent', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: tab === "sent" ? 600 : 400 }}
        >
          Pesan Terkirim
        </button>
      </div>

      <div className="inbox-content" style={{ flex: 1, background: 'white', padding: '2.5rem', borderRadius: '16px', border: '1px solid var(--dash-border)' }}>
        {tab === "compose" && (
          <form action={async (fd) => {
            setLoading(true)
            await sendMessage(fd)
            setTab("sent")
            setLoading(false)
          }} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Kirim Pesan Internal</h2>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Kepada (Penerima)</label>
              <select name="receiverId" required style={{ width: '100%', padding: '0.875rem', borderRadius: '8px', border: '1px solid var(--dash-border)', outline: 'none' }}>
                <option value="">-- Pilih Rekan Jurnalis/Admin --</option>
                {colleagues.map((c: any) => (
                  <option key={c.id} value={c.id}>{c.name} ({c.role})</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Subjek</label>
              <input name="subject" required type="text" placeholder="Masukkan judul pesan..." style={{ width: '100%', padding: '0.875rem', borderRadius: '8px', border: '1px solid var(--dash-border)', outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Isi Pesan</label>
              <textarea name="content" required rows={6} placeholder="Tuliskan pesan Anda di sini..." style={{ width: '100%', padding: '0.875rem', borderRadius: '8px', border: '1px solid var(--dash-border)', outline: 'none', resize: 'vertical' }}></textarea>
            </div>
            <button disabled={loading} type="submit" style={{ padding: '1rem 2rem', background: 'var(--dash-brand)', color: 'white', borderRadius: '8px', border: 'none', fontWeight: 600, cursor: 'pointer', alignSelf: 'flex-start', marginTop: '0.5rem' }}>
              {loading ? "Mengirim..." : "Kirim Sekarang"}
            </button>
          </form>
        )}

        {tab === "inbox" && (
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Kotak Masuk Anda</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {received.length === 0 ? <p style={{ color: 'var(--dash-text-muted)' }}>Kotak masuk Anda masih kosong.</p> : received.map((m: any) => (
                <div key={m.id} style={{ padding: '1.5rem', border: '1px solid var(--dash-border)', borderRadius: '12px', backgroundColor: m.read ? 'transparent' : '#f0fdf4', transition: '0.2s' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ width: 30, height: 30, borderRadius: '50%', backgroundColor: 'var(--dash-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {m.sender.name.charAt(0)}
                      </div>
                      {m.sender.name}
                    </div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--dash-text-muted)' }}>{new Date(m.createdAt).toLocaleString()}</div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}>{m.subject}</div>
                  <p style={{ color: 'var(--dash-text)', marginBottom: '1.5rem', lineHeight: 1.6 }}>{m.content}</p>
                  {!m.read && (
                    <button onClick={async () => await markMessageRead(m.id)} style={{ fontSize: '0.875rem', background: 'none', border: 'none', color: 'var(--dash-brand)', cursor: 'pointer', padding: 0, fontWeight: 600 }}>
                      Tandai sudah dibaca ✓
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "sent" && (
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Pesan Terkirim</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {sent.length === 0 ? <p style={{ color: 'var(--dash-text-muted)' }}>Anda belum mengirim pesan apapun.</p> : sent.map((m: any) => (
                <div key={m.id} style={{ padding: '1.5rem', border: '1px solid var(--dash-border)', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div style={{ fontWeight: 600 }}>Kepada: {m.receiver.name}</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--dash-text-muted)' }}>{new Date(m.createdAt).toLocaleString()}</div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}>{m.subject}</div>
                  <p style={{ color: 'var(--dash-text)', lineHeight: 1.6 }}>{m.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
