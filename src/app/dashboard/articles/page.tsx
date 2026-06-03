import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import Link from "next/link"
import { Plus, Edit, Trash2 } from "lucide-react"
import { redirect } from "next/navigation"
import ArticleRowActions from "./ArticleRowActions"

export default async function ArticlesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const resolvedParams = await searchParams;
  const categoryId = resolvedParams?.category;

  const session = await auth()
  if (!session?.user) redirect("/login")

  // Jika ADMIN, tampilkan semua. Jika AUTHOR, hanya miliknya.
  // Jika ada filter kategori, tambahkan ke kriteria pencarian
  const articles = await prisma.article.findMany({
    where: {
      ...(session.user.role !== "ADMIN" ? { authorId: session.user.id } : {}),
      ...(categoryId ? { categoryId } : {})
    },
    include: {
      category: true,
      author: true
    },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Manajemen Artikel</h1>
          <p className="page-subtitle">Kelola semua artikel berita yang telah diterbitkan atau masih berupa draft.</p>
        </div>
        <div className="header-actions">
          <Link href="/dashboard/articles/create" className="btn btn-primary" style={{ textDecoration: 'none' }}>
            <Plus size={18} />
            <span>Tulis Artikel Baru</span>
          </Link>
        </div>
      </div>

      <div className="widget" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid var(--dash-border)' }}>
            <tr>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--dash-text-muted)' }}>Judul</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--dash-text-muted)' }}>Kategori</th>
              {session.user.role === "ADMIN" && <th style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--dash-text-muted)' }}>Penulis</th>}
              <th style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--dash-text-muted)' }}>Status</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--dash-text-muted)' }}>Tanggal</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--dash-text-muted)', textAlign: 'right' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {articles.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: '2rem', textAlign: 'center', color: 'var(--dash-text-muted)' }}>
                  Belum ada artikel. Klik "Tulis Artikel Baru" untuk mulai.
                </td>
              </tr>
            ) : articles.map((article) => (
              <tr key={article.id} style={{ borderBottom: '1px solid var(--dash-border)' }}>
                <td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>
                  <div style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {article.title}
                  </div>
                </td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <span style={{ backgroundColor: '#f3f4f6', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem' }}>
                    {article.category?.name || 'Uncategorized'}
                  </span>
                </td>
                {session.user.role === "ADMIN" && (
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--dash-text-muted)' }}>{article.author.name}</td>
                )}
                <td style={{ padding: '1rem 1.5rem' }}>
                  <span style={{ 
                    backgroundColor: article.published ? '#dcfce7' : '#fef9c3', 
                    color: article.published ? '#166534' : '#854d0e',
                    padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600
                  }}>
                    {article.published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--dash-text-muted)', fontSize: '0.875rem' }}>
                  {article.createdAt.toLocaleDateString('id-ID')}
                </td>
                <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                  <ArticleRowActions articleId={article.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
