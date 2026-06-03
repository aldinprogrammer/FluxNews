import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { Trash2, ArrowUpCircle, ArrowDownCircle, Shield } from "lucide-react"
import { changeUserRole, deleteUser } from "./actions"

export default async function TeamPage() {
  const session = await auth()
  if (session?.user?.role !== "ADMIN") redirect("/dashboard")

  const users = await prisma.user.findMany({
    include: {
      _count: {
        select: { articles: true, comments: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tim & Penulis</h1>
          <p className="page-subtitle">Kelola struktur redaksi dan peran staf portal berita Anda.</p>
        </div>
      </div>

      <div className="team-grid">
        {users.map(u => (
          <div className="team-card" key={u.id}>
            <div className="team-avatar">
              <img src={u.image || `https://ui-avatars.com/api/?name=${u.name || "Anon"}&background=random`} alt={u.name || "User"} />
            </div>
            <h3 className="team-name">{u.name || "Anonim"}</h3>
            <p className="team-email">{u.email || "No Email"}</p>
            
            <div className={`role-badge role-${u.role.toLowerCase()}`}>
              {u.role}
            </div>

            <div className="team-stats">
              <div className="stat-item">
                <span>{u._count.articles}</span>
                <span>Artikel</span>
              </div>
              <div className="stat-item">
                <span>{u._count.comments}</span>
                <span>Komentar</span>
              </div>
            </div>

            {session?.user?.id !== u.id && (
              <div className="team-actions">
                {u.role === "USER" ? (
                  <form action={async () => { "use server"; await changeUserRole(u.id, "AUTHOR") }} className="full-width">
                    <button type="submit" className="btn btn-outline btn-small full-width" style={{ color: 'var(--dash-brand)' }}>
                      <ArrowUpCircle size={14} /> Angkat (Author)
                    </button>
                  </form>
                ) : u.role === "AUTHOR" ? (
                  <>
                    <form action={async () => { "use server"; await changeUserRole(u.id, "ADMIN") }} className="full-width">
                      <button type="submit" className="btn btn-outline btn-small full-width text-green">
                        <Shield size={14} /> Jadikan Admin
                      </button>
                    </form>
                    <form action={async () => { "use server"; await changeUserRole(u.id, "USER") }} className="full-width">
                      <button type="submit" className="btn btn-outline btn-small full-width text-muted">
                        <ArrowDownCircle size={14} /> Demote
                      </button>
                    </form>
                  </>
                ) : (
                  <form action={async () => { "use server"; await changeUserRole(u.id, "AUTHOR") }} className="full-width">
                    <button type="submit" className="btn btn-outline btn-small full-width text-muted">
                      <ArrowDownCircle size={14} /> Turunkan (Author)
                    </button>
                  </form>
                )}

                {u._count.articles === 0 && (
                  <form action={async () => { "use server"; await deleteUser(u.id) }}>
                    <button type="submit" className="btn btn-outline btn-small text-red" title="Hapus Akun">
                      <Trash2 size={14} />
                    </button>
                  </form>
                )}
              </div>
            )}
            
            {session?.user?.id === u.id && (
               <div style={{ color: 'var(--dash-text-muted)', fontSize: '0.75rem', marginTop: '0.5rem' }}>Ini adalah Anda</div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
