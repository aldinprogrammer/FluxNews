"use client"
import { useState } from "react"
import Link from "next/link"

export default function AuthorTabsClient({ articles }: { articles: any[] }) {
  const [tab, setTab] = useState("karya")

  // Filter artikel yang memiliki setidaknya 1 like, lalu urutkan dari yang paling banyak like-nya
  const likedArticles = articles.filter(a => a.likes > 0).sort((a, b) => b.likes - a.likes)
  
  const displayArticles = tab === "karya" ? articles : likedArticles

  return (
    <>
      <div className="author-tabs">
        <div 
          className={`tab ${tab === "karya" ? "active" : ""}`} 
          onClick={() => setTab("karya")}
        >
          Karya <span>{articles.length}</span>
        </div>
        <div 
          className={`tab ${tab === "disukai" ? "active" : ""}`} 
          onClick={() => setTab("disukai")}
        >
          Disukai <span>{likedArticles.length}</span>
        </div>
      </div>

      <section className="author-articles">
        {displayArticles.length === 0 ? (
          <div className="empty-state">
            {tab === "karya" 
              ? "Penulis ini belum mempublikasikan karya apa pun." 
              : "Belum ada karya penulis ini yang mendapatkan Like dari pembaca."}
          </div>
        ) : (
          <div className="article-grid">
            {displayArticles.map((article: any) => (
              <Link href={`/article/${article.slug}`} key={article.id} className="article-card">
                <div className="card-image-wrap">
                  <span className="card-badge">{article.category?.name || 'Umum'}</span>
                  <img src={article.image || 'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=800&q=80'} alt={article.title} className="card-image" />
                </div>
                <div className="card-meta" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{new Date(article.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })} • {article.readTime} mins read</span>
                  {article.likes > 0 && <span style={{ color: '#ec4899', fontWeight: 600 }}>❤️ {article.likes}</span>}
                </div>
                <h3 className="card-title">{article.title}</h3>
                <p className="card-excerpt">{article.excerpt}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
