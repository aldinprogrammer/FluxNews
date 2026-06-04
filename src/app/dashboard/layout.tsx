import { auth, signOut } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import Link from "next/link"
import { 
  LayoutDashboard, FileText, Tags, Users, Settings, LogOut, 
  MessageSquare, Mail
} from "lucide-react"
import "./dashboard.css"
import TopbarClient from "@/components/dashboard/TopbarClient"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user) redirect("/login")

  const dbUser = await prisma.user.findUnique({
    where: { id: session.user.id }
  })

  if (!dbUser) {
    redirect("/api/auth/signout")
  }

  const unreadNotifications = await prisma.notification.findMany({
    where: { userId: session.user.id, read: false },
    orderBy: { createdAt: 'desc' }
  })

  const unreadMessagesCount = await prisma.message.count({
    where: { receiverId: session.user.id, read: false }
  })

  return (
    <div className="dashboard-wrapper">
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <div className="brand-logo">
            <div className="logo-icon">F</div>
            <span className="brand-name">Flux.</span>
          </div>
        </div>

        <div className="sidebar-menu">
          <p className="menu-label">MENU</p>
          <nav className="nav-links">
            <Link href="/dashboard" className="nav-item active">
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </Link>
            <Link href="/dashboard/articles" className="nav-item">
              <FileText size={20} />
              <span>Artikel</span>
            </Link>
            {session.user.role === "ADMIN" && (
              <Link href="/dashboard/categories" className="nav-item">
                <Tags size={20} />
                <span>Kategori</span>
              </Link>
            )}
            {session.user.role === "ADMIN" && (
              <Link href="/dashboard/team" className="nav-item">
                <Users size={20} />
                <span>Tim & Penulis</span>
              </Link>
            )}
            {session.user.role === "ADMIN" && (
              <Link href="/dashboard/comments" className="nav-item">
                <MessageSquare size={20} />
                <span>Komentar</span>
              </Link>
            )}
            {session.user.role === "ADMIN" && (
              <Link href="/dashboard/newsletter" className="nav-item">
                <Mail size={20} />
                <span>Newsletter</span>
              </Link>
            )}
          </nav>

          <p className="menu-label mt-8">GENERAL</p>
          <nav className="nav-links">
            <Link href="/dashboard/settings" className="nav-item">
              <Settings size={20} />
              <span>Pengaturan</span>
            </Link>
            <form action={async () => {
              "use server"
              await signOut({ redirectTo: "/login" })
            }}>
              <button className="nav-item logout-btn" type="submit">
                <LogOut size={20} />
                <span>Keluar</span>
              </button>
            </form>
          </nav>
        </div>

        <div className="sidebar-promo">
          <div className="promo-card">
            <h4>Flux Mobile App</h4>
            <p>Kelola artikel di mana saja.</p>
            <button className="promo-btn">Download</button>
          </div>
        </div>
      </aside>

      <div className="dashboard-content">
        <TopbarClient 
          dbUser={dbUser} 
          notifications={unreadNotifications} 
          unreadMessagesCount={unreadMessagesCount} 
        />

        <main className="main-area">
          {children}
        </main>
      </div>
    </div>
  )
}
