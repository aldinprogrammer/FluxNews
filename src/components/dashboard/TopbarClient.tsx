"use client"
import { useState, useEffect } from "react"
import { Search, Bell, Mail, Menu, X } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { markNotificationRead } from "@/app/dashboard/actions"

export default function TopbarClient({ dbUser, notifications, unreadMessagesCount }: any) {
  const router = useRouter()
  const [search, setSearch] = useState("")
  const [showNotif, setShowNotif] = useState(false)

  const handleSearch = (e: any) => {
    if (e.key === 'Enter' && search.trim()) {
      router.push(`/dashboard/articles?search=${encodeURIComponent(search)}`)
    }
  }

  const toggleSidebar = () => {
    const wrapper = document.querySelector('.dashboard-wrapper');
    if (wrapper) {
      wrapper.classList.toggle('sidebar-open');
    }
  }

  // Tutup sidebar jika user menekan sembarang tempat di mobile
  useEffect(() => {
    const handleOutsideClick = (e: any) => {
      if (window.innerWidth <= 768) {
        const sidebar = document.querySelector('.dashboard-sidebar');
        const wrapper = document.querySelector('.dashboard-wrapper');
        const menuBtn = document.querySelector('.mobile-menu-btn');
        if (sidebar && wrapper && !sidebar.contains(e.target) && !menuBtn?.contains(e.target)) {
          wrapper.classList.remove('sidebar-open');
        }
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header className="dashboard-topbar" style={{ position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button 
          className="icon-btn mobile-menu-btn" 
          onClick={toggleSidebar}
          style={{ display: 'none' }} // Akan dimunculkan via CSS jika perlu, tapi kita akali lewat style inline saja agar cepat
        >
          <Menu size={20} />
        </button>
        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Cari judul artikel..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
          />
          <kbd className="shortcut-key">↵</kbd>
        </div>
      </div>

      <div className="topbar-actions">
        <Link href="/dashboard/inbox" className="icon-btn" style={{ position: 'relative' }}>
          <Mail size={20} />
          {unreadMessagesCount > 0 && (
            <span style={{ position: 'absolute', top: -5, right: -5, background: '#ef4444', color: 'white', borderRadius: '50%', width: 18, height: 18, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {unreadMessagesCount}
            </span>
          )}
        </Link>
        
        <div style={{ position: 'relative' }}>
          <button className="icon-btn" onClick={() => setShowNotif(!showNotif)}>
            <Bell size={20} />
            {notifications.length > 0 && (
              <span style={{ position: 'absolute', top: -5, right: -5, background: '#ef4444', color: 'white', borderRadius: '50%', width: 18, height: 18, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                {notifications.length}
              </span>
            )}
          </button>
          
          {showNotif && (
            <div style={{ position: 'absolute', top: '120%', right: 0, width: 320, background: 'white', border: '1px solid var(--dash-border)', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', zIndex: 50, maxHeight: 400, overflowY: 'auto' }}>
              <div style={{ padding: '1rem', borderBottom: '1px solid var(--dash-border)', fontWeight: 600, position: 'sticky', top: 0, backgroundColor: 'white' }}>
                Notifikasi Terbaru
              </div>
              {notifications.length === 0 ? (
                <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--dash-text-muted)', fontSize: '0.875rem' }}>
                  Tidak ada notifikasi baru.
                </div>
              ) : (
                notifications.map((n: any) => (
                  <div key={n.id} style={{ padding: '1rem', borderBottom: '1px solid var(--dash-border)', fontSize: '0.875rem', backgroundColor: '#f0fdf4' }}>
                    <div style={{ fontWeight: 600, marginBottom: '0.25rem', color: 'var(--dash-text)' }}>{n.title}</div>
                    <div style={{ color: 'var(--dash-text-muted)', marginBottom: '0.5rem', lineHeight: 1.4 }}>{n.message}</div>
                    <button 
                      onClick={async () => {
                        await markNotificationRead(n.id)
                      }} 
                      style={{ fontSize: '0.75rem', background: 'none', border: 'none', color: 'var(--dash-brand)', cursor: 'pointer', padding: 0, fontWeight: 600 }}
                    >
                      Tandai sudah dibaca ✓
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <div className="user-profile">
          <div className="avatar" style={{ padding: dbUser?.image ? 0 : undefined, overflow: 'hidden' }}>
            {dbUser?.image ? (
              <img src={dbUser.image} alt={dbUser.name || "User"} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              dbUser?.name?.charAt(0) || "A"
            )}
          </div>
          <div className="user-details">
            <span className="user-name">{dbUser?.name || "Author"}</span>
            <span className="user-email">{dbUser?.email}</span>
          </div>
        </div>
      </div>
    </header>
  )
}
