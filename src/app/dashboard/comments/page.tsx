import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { Trash2 } from "lucide-react"
import { deleteComment } from "./actions"

export default async function CommentsPage() {
  const session = await auth()
  if (session?.user?.role !== "ADMIN") redirect("/dashboard")

  const comments = await prisma.comment.findMany({
    include: { article: true },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Moderasi Komentar</h1>
          <p className="page-subtitle">Kelola dan awasi interaksi pembaca di artikel Anda.</p>
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Pengirim</th>
              <th>Komentar</th>
              <th>Di Artikel</th>
              <th>Tanggal</th>
              <th className="text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {comments.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center" style={{ padding: '2rem', color: 'var(--color-text-muted)' }}>
                  Belum ada komentar sama sekali.
                </td>
              </tr>
            ) : comments.map(comment => (
              <tr key={comment.id}>
                <td><strong>{comment.guestName || "Anonim"}</strong></td>
                <td><p style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', margin: 0 }}>{comment.content}</p></td>
                <td><a href={`/article/${comment.article.slug}`} target="_blank" style={{ color: 'var(--color-primary)' }}>{comment.article.title}</a></td>
                <td>{new Date(comment.createdAt).toLocaleDateString('id-ID')}</td>
                <td className="text-right">
                  <form action={async () => {
                    "use server"
                    await deleteComment(comment.id)
                  }}>
                    <button type="submit" className="icon-btn text-red" title="Hapus Komentar">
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
