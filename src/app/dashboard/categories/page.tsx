import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Plus, Trash2, ExternalLink } from "lucide-react"
import { createCategory, deleteCategory } from "./actions"

export default async function CategoriesPage() {
  const session = await auth()
  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/dashboard")
  }

  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: { articles: true }
      }
    },
    orderBy: { name: 'asc' }
  })

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Manajemen Kategori</h1>
          <p className="page-subtitle">Kelola kategori topik berita (Khusus Admin).</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        {/* Form Tambah Kategori */}
        <div className="widget" style={{ alignSelf: 'start' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 600 }}>Tambah Kategori</h3>
          <form action={createCategory} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Nama Kategori</label>
              <input 
                type="text" 
                name="name" 
                required
                placeholder="Contoh: Teknologi"
                style={{ width: '100%', padding: '0.6rem 1rem', borderRadius: '8px', border: '1px solid var(--dash-border)', outline: 'none' }}
              />
            </div>
            <button type="submit" className="btn btn-primary full-width">
              <Plus size={16} />
              <span>Simpan Kategori</span>
            </button>
          </form>
        </div>

        {/* Tabel Kategori */}
        <div className="widget" style={{ padding: 0, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid var(--dash-border)' }}>
              <tr>
                <th style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--dash-text-muted)' }}>Nama Kategori</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--dash-text-muted)' }}>Slug</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--dash-text-muted)' }}>Jumlah Artikel</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--dash-text-muted)', textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {categories.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ padding: '2rem', textAlign: 'center', color: 'var(--dash-text-muted)' }}>
                    Belum ada kategori.
                  </td>
                </tr>
              ) : categories.map((cat) => (
                <tr key={cat.id} style={{ borderBottom: '1px solid var(--dash-border)' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>
                    <Link href={`/dashboard/articles?category=${cat.id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-brand)', textDecoration: 'none' }} title="Lihat semua artikel di kategori ini">
                      {cat.name}
                      <ExternalLink size={14} />
                    </Link>
                  </td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--dash-text-muted)' }}>{cat.slug}</td>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <span style={{ backgroundColor: '#f3f4f6', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem' }}>
                      {cat._count.articles} Artikel
                    </span>
                  </td>
                  <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                    <form action={deleteCategory}>
                      <input type="hidden" name="id" value={cat.id} />
                      <button type="submit" className="icon-btn" style={{ width: '32px', height: '32px', color: '#ef4444', marginLeft: 'auto' }} title="Hapus Kategori">
                        <Trash2 size={16} />
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
