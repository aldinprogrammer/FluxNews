import { auth } from "@/lib/auth"
import { Plus, ArrowUpRight, TrendingUp, Calendar as CalIcon, Settings, BarChart2 } from "lucide-react"
import { prisma } from "@/lib/prisma"
import Link from "next/link"
import TrafficChart from "@/components/dashboard/TrafficChart"

export default async function DashboardHome() {
  const session = await auth()
  
  // Fetch real stats
  const totalArticles = await prisma.article.count()
  const totalComments = await prisma.comment.count()
  
  // Fetch new analytics stats
  const totalPageViews = await prisma.pageVisit.count()
  const uniqueVisitors = await prisma.pageVisit.findMany({
    distinct: ['sessionId'],
    select: { sessionId: true }
  }).then(res => res.length)
  
  // Fetch recent articles
  const recentArticles = await prisma.article.findMany({
    take: 3,
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      title: true,
      published: true,
      createdAt: true
    }
  })

  // Traffic Chart Data (Last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  
  const recentVisits = await prisma.pageVisit.findMany({
    where: { createdAt: { gte: sevenDaysAgo } },
    select: { createdAt: true }
  })
  
  const chartMap = new Map();
  // Initialize map with last 7 days
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    chartMap.set(d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }), 0);
  }
  
  recentVisits.forEach(v => {
    const key = v.createdAt.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
    if (chartMap.has(key)) {
      chartMap.set(key, chartMap.get(key) + 1);
    }
  })
  
  const chartData = Array.from(chartMap.entries()).map(([date, views]) => ({ date, views }));
  
  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Pantau performa dan trafik portal berita Anda secara real-time.</p>
        </div>
        <div className="header-actions">
          <Link href="/" target="_blank" className="btn btn-outline">Lihat Website</Link>
          <Link href="/dashboard/articles/create" className="btn btn-primary">
            <Plus size={18} />
            <span>Tulis Artikel</span>
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card active">
          <div className="stat-header">
            <h3>Total Pageviews</h3>
            <button className="icon-btn-small"><ArrowUpRight size={16} /></button>
          </div>
          <div className="stat-value">{totalPageViews}</div>
          <div className="stat-footer text-green">
            <TrendingUp size={14} />
            <span>Kunjungan halaman keseluruhan</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <h3>Total Visitors</h3>
            <button className="icon-btn-small"><ArrowUpRight size={16} /></button>
          </div>
          <div className="stat-value">{uniqueVisitors}</div>
          <div className="stat-footer text-green">
            <TrendingUp size={14} />
            <span>Pengunjung unik</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <h3>Total Comments</h3>
            <button className="icon-btn-small"><ArrowUpRight size={16} /></button>
          </div>
          <div className="stat-value">{totalComments}</div>
          <div className="stat-footer text-green">
            <TrendingUp size={14} />
            <span>Interaksi pembaca</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <h3>Total Artikel</h3>
            <button className="icon-btn-small"><ArrowUpRight size={16} /></button>
          </div>
          <div className="stat-value">{totalArticles}</div>
          <div className="stat-footer text-muted">
            <span>Draf & Publik</span>
          </div>
        </div>
      </div>

      <div className="dashboard-widgets">
        <div className="widget widget-chart">
          <h3>Statistik Kunjungan (7 Hari Terakhir)</h3>
          <div style={{ marginTop: '1.5rem', marginLeft: '-1rem' }}>
            <TrafficChart data={chartData} />
          </div>
        </div>

        <div className="widget widget-meeting">
          <h3>Pintas Cepat</h3>
          <div className="meeting-card" style={{ gap: '1rem', display: 'flex', flexDirection: 'column' }}>
            <Link href="/dashboard/categories" className="btn btn-outline full-width" style={{ justifyContent: 'flex-start' }}>
              <BarChart2 size={16} style={{ marginRight: '0.5rem' }} /> Kelola Kategori
            </Link>
            <Link href="/dashboard/articles" className="btn btn-outline full-width" style={{ justifyContent: 'flex-start' }}>
              <Settings size={16} style={{ marginRight: '0.5rem' }} /> Daftar Artikel
            </Link>
          </div>
        </div>

        <div className="widget widget-list">
          <div className="widget-header">
            <h3>Artikel Terbaru</h3>
            <Link href="/dashboard/articles/create" className="btn btn-outline btn-small">+ Baru</Link>
          </div>
          <div className="list-items">
            {recentArticles.length === 0 ? (
              <div style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Belum ada artikel.</div>
            ) : (
              recentArticles.map((article) => (
                <div className="list-item" key={article.id}>
                  <div className={`item-icon ${article.published ? 'bg-green' : 'bg-orange'}`}></div>
                  <div className="item-info">
                    <h4 style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '180px' }}>
                      {article.title}
                    </h4>
                    <p>{article.published ? 'Dipublikasi' : 'Draf'}: {new Date(article.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
