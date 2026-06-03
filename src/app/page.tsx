import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function Home({ searchParams }: { searchParams: Promise<{ category?: string, page?: string, q?: string }> }) {
  const resolvedParams = await searchParams;
  const currentCategory = resolvedParams?.category || 'Semua';
  const currentPage = parseInt(resolvedParams?.page || '1');
  const searchQuery = resolvedParams?.q || '';

  // Fetch all categories for filter tabs
  const allCategories = await prisma.category.findMany({
    orderBy: { name: 'asc' }
  })

  // Hero Article: Selalu ambil artikel featured terbaru, jika tidak ada baru ambil artikel terbaru biasa
  let absoluteLatest = await prisma.article.findFirst({
    where: { published: true, featured: true },
    orderBy: { createdAt: 'desc' },
    include: { category: true, author: true }
  })

  if (!absoluteLatest) {
    absoluteLatest = await prisma.article.findFirst({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
      include: { category: true, author: true }
    })
  }

  // Total keseluruhan artikel yang di-publish (untuk info Banner)
  const totalArticles = await prisma.article.count({ where: { published: true } })

  // Pagination & Filtering Logic untuk Grid
  const whereClause: any = { published: true }
  if (currentCategory !== 'Semua') {
    whereClause.category = { slug: currentCategory }
  }
  
  // Jika ada query pencarian
  if (searchQuery) {
    whereClause.OR = [
      { title: { contains: searchQuery } },
      { excerpt: { contains: searchQuery } }
    ]
  }
  
  // Jangan tampilkan artikel hero di dalam grid agar tidak duplikat (kecuali jika sedang pencarian)
  if (absoluteLatest && !searchQuery) {
    whereClause.id = { not: absoluteLatest.id }
  }

  const pageSize = 6;
  const skipCount = (currentPage - 1) * pageSize;

  const totalGridArticles = await prisma.article.count({ where: whereClause });
  
  const displayArticles = await prisma.article.findMany({
    where: whereClause,
    include: { category: true, author: true },
    orderBy: { createdAt: 'desc' },
    take: pageSize,
    skip: skipCount,
  })

  // Fetch 4 top articles for editorial grid
  const editorialArticles = await prisma.article.findMany({
    where: { published: true },
    include: { category: true, author: true },
    orderBy: { likes: 'desc' },
    take: 4,
  })

  // Sembunyikan Hero jika sedang mencari sesuatu
  const heroArticle = (currentPage === 1 && !searchQuery) ? absoluteLatest : null;
  
  // Hitung total halaman berdasarkan sisa artikel di grid
  const totalPages = Math.max(1, Math.ceil(totalGridArticles / pageSize));

  return (
    <>
      <Navbar solid={!heroArticle} />
      <main>
        {/* Hero Section */}
        {heroArticle && (
          <section className="hero">
            <img src={heroArticle.image || "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80"} alt="Hero background" className="hero-bg" />
            <div className="hero-overlay"></div>
            <div className="container">
              <span className="badge">{heroArticle.category.name}</span>
              <h1 className="hero-title">{heroArticle.title}</h1>
              <p className="hero-desc">{heroArticle.excerpt}</p>
              <div className="hero-meta">
                <Link href={`/author/${heroArticle.author.username || heroArticle.author.id}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'inherit', textDecoration: 'none' }}>
                  <img 
                    src={heroArticle.author.image || `https://ui-avatars.com/api/?name=${heroArticle.author.name || 'A'}&background=1a5d43&color=fff`} 
                    alt={heroArticle.author.name || 'Author'} 
                    className="author-avatar" 
                    style={{ objectFit: 'cover' }}
                  />
                  <span style={{ fontWeight: 600 }}>{heroArticle.author.name}</span>
                </Link>
                <span>•</span>
                <span>{new Date(heroArticle.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })} — {heroArticle.readTime} mins read</span>
                <Link href={`/article/${heroArticle.slug}`} className="btn btn-primary" style={{ marginLeft: '1rem' }}>Baca Selengkapnya</Link>
              </div>
            </div>
          </section>
        )}

        {/* Blog Section */}
        <section className="blog-section container" style={{ paddingTop: heroArticle ? '5rem' : '4rem' }}>
          <div className="section-header">
            <h2 className="section-title">
              {searchQuery ? `Hasil Pencarian: "${searchQuery}"` : "Berita Terbaru"}
            </h2>
            <p className="section-subtitle">
              {searchQuery ? `Ditemukan ${totalGridArticles} berita.` : "Di sini, kami membagikan liputan, panduan, dan cerita yang menginspirasi."}
            </p>
          </div>

          <div className="blog-filters">
            <div className="filter-tabs" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <Link href="/?category=Semua" className={`filter-tab ${currentCategory === 'Semua' ? 'active' : ''}`}>Semua</Link>
              {allCategories.map(cat => (
                <Link 
                  key={cat.id} 
                  href={`/?category=${cat.slug}`} 
                  className={`filter-tab ${currentCategory === cat.slug ? 'active' : ''}`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {displayArticles.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--color-text-muted)' }}>
              Belum ada artikel di kategori ini.
            </div>
          ) : (
            <div className="article-grid">
              {displayArticles.map((article: any) => (
                <Link href={`/article/${article.slug}`} key={article.id} className="article-card">
                  <div className="card-image-wrap">
                    <span className="card-badge">{article.category?.name || 'Umum'}</span>
                    <img src={article.image || 'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=800&q=80'} alt={article.title} className="card-image" />
                  </div>
                  <div className="card-meta">
                    {new Date(article.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })} • {article.readTime} mins read
                  </div>
                  <h3 className="card-title">{article.title}</h3>
                  <p className="card-excerpt">{article.excerpt}</p>
                  <div className="card-author">
                    <img src={article.author.image || `https://ui-avatars.com/api/?name=${article.author.name || 'A'}&background=1a5d43&color=fff`} alt={article.author.name || 'Author'} />
                    <span className="card-author-name">{article.author.name}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              {currentPage > 1 && (
                <Link href={`/?category=${currentCategory}&page=${currentPage - 1}`} className="page-item">&lt;</Link>
              )}
              
              {Array.from({ length: totalPages }).map((_, i) => (
                <Link 
                  key={i} 
                  href={`/?category=${currentCategory}&page=${i + 1}`} 
                  className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}
                >
                  {i + 1}
                </Link>
              ))}

              {currentPage < totalPages && (
                <Link href={`/?category=${currentCategory}&page=${currentPage + 1}`} className="page-item">&gt;</Link>
              )}
            </div>
          )}

          {/* Editorial / Featured Section */}
          <div className="section-header" style={{ marginTop: '4rem', marginBottom: '2rem' }}>
            <h2 className="section-title">Pilihan Editor</h2>
          </div>
          
          {editorialArticles.length >= 4 && (
            <div className="editorial-grid">
              {/* Card 1: Large Left */}
              <Link href={`/article/${editorialArticles[0].slug}`} className="edit-card edit-card-large">
                <img src={editorialArticles[0].image || undefined} alt={editorialArticles[0].title} />
                <div className="edit-content">
                  <span className="edit-cat">{editorialArticles[0].category.name}</span>
                  <h3 className="edit-title">{editorialArticles[0].title}</h3>
                  <p className="edit-excerpt">{editorialArticles[0].excerpt}</p>
                  <div style={{ fontWeight: 600, fontSize: '0.75rem', marginBottom: '1.5rem' }}>READ MORE &rarr;</div>
                  <div className="edit-meta">
                    <span>By {editorialArticles[0].author.name} &nbsp;&nbsp; {new Date(editorialArticles[0].createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                </div>
              </Link>

              {/* Card 2: Top Right (Wide) */}
              <Link href={`/article/${editorialArticles[1].slug}`} className="edit-card edit-card-wide">
                <img src={editorialArticles[1].image || undefined} alt={editorialArticles[1].title} />
                <div className="edit-content">
                  <span className="edit-cat">{editorialArticles[1].category.name}</span>
                  <h3 className="edit-title">{editorialArticles[1].title}</h3>
                  <p className="edit-excerpt">{editorialArticles[1].excerpt}</p>
                  <div className="edit-meta" style={{ marginTop: 'auto' }}>
                    <span>{new Date(editorialArticles[1].createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    <span>&hearts; {editorialArticles[1].likes}</span>
                  </div>
                </div>
              </Link>

              {/* Card 3: Bottom Middle (Quote) */}
              <Link href={`/article/${editorialArticles[2].slug}`} className="edit-card edit-card-quote">
                <div className="quote-icon">❝</div>
                <h3 className="quote-text">{editorialArticles[2].title}</h3>
                <div className="edit-meta" style={{ marginTop: 'auto' }}>
                  <span>By {editorialArticles[2].author.name}</span>
                </div>
              </Link>

              {/* Card 4: Bottom Right (Tall) */}
              <Link href={`/article/${editorialArticles[3].slug}`} className="edit-card edit-card-tall">
                <img src={editorialArticles[3].image || undefined} alt={editorialArticles[3].title} />
                <div className="edit-content">
                  <span className="edit-cat">{editorialArticles[3].category.name}</span>
                  <h3 className="edit-title">{editorialArticles[3].title}</h3>
                  <div className="edit-meta" style={{ marginTop: 'auto' }}>
                    <span>{new Date(editorialArticles[3].createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    <span>&hearts; {editorialArticles[3].likes}</span>
                  </div>
                </div>
              </Link>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  )
}
