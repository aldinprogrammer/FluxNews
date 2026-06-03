import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { Trash2 } from "lucide-react"
import { deleteSubscriber } from "./actions"
import CopyButton from "./CopyButton"

export default async function NewsletterPage() {
  const session = await auth()
  if (session?.user?.role !== "ADMIN") redirect("/dashboard")

  const subscribers = await prisma.newsletter.findMany({
    orderBy: { createdAt: 'desc' }
  })
  
  const allEmails = subscribers.map(s => s.email).join(", ")

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Manajemen Newsletter</h1>
          <p className="page-subtitle">Kelola daftar kontak pelanggan yang mendaftar via footer.</p>
        </div>
        <div className="header-actions">
          {subscribers.length > 0 && <CopyButton emails={allEmails} />}
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Tanggal Langganan</th>
              <th className="text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.length === 0 ? (
              <tr>
                <td colSpan={3} className="text-center" style={{ padding: '2rem', color: 'var(--color-text-muted)' }}>
                  Belum ada pelanggan newsletter.
                </td>
              </tr>
            ) : subscribers.map(sub => (
              <tr key={sub.id}>
                <td><strong>{sub.email}</strong></td>
                <td>{new Date(sub.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</td>
                <td className="text-right">
                  <form action={async () => {
                    "use server"
                    await deleteSubscriber(sub.id)
                  }}>
                    <button type="submit" className="icon-btn text-red" title="Hapus Pelanggan">
                      <Trash2 size={18} />
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
