import Link from "next/link"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import SearchInput from "./SearchInput"

export default async function Navbar({ solid = false }: { solid?: boolean }) {
  const session = await auth()
  
  // Ambil 5 kategori terpopuler untuk ditampilkan di Navbar
  const allCats = await prisma.category.findMany({
    include: { _count: { select: { articles: true } } }
  })
  const topCategories = allCats
    .sort((a, b) => b._count.articles - a._count.articles)
    .slice(0, 5)

  return (
    <nav className={`navbar ${solid ? 'navbar-solid' : ''}`}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
          <Link href="/" className="nav-brand">
            <div style={{ width: '24px', height: '24px', backgroundColor: 'white', color: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px', fontSize: '14px' }}>F</div>
            Flux.
          </Link>
          <div className="nav-links">
            {topCategories.map(c => (
              <Link key={c.id} href={`/?category=${c.slug}`}>{c.name}</Link>
            ))}
          </div>
        </div>
        
        <div className="nav-actions">
          <SearchInput />
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '1rem' }}>
            {session ? (
              <Link href="/dashboard" className="btn btn-white">Dashboard</Link>
            ) : (
              <>
                <Link href="/login" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Masuk</Link>
                <Link href="/login" className="btn btn-white">Daftar</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
