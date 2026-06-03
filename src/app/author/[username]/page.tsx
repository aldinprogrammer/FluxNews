import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import Link from "next/link"
import { auth } from "@/lib/auth"
import FollowButton from "./FollowButton"
import AuthorTabsClient from "./AuthorTabsClient"
import "./author.css"

export async function generateMetadata({ params }: any) {
  const { username } = await params;
  const author = await prisma.user.findFirst({
    where: { OR: [{ username }, { id: username }] }
  })
  if (!author) return { title: 'Author Not Found' }
  return { title: `${author.name} - Penulis di Flux News` }
}

export default async function AuthorPage({ params }: any) {
  const { username } = await params;
  const session = await auth();

  const author = await prisma.user.findFirst({
    where: { OR: [{ username }, { id: username }] },
    include: {
      followers: { select: { id: true } },
      articles: {
        where: { published: true },
        include: { category: true },
        orderBy: { createdAt: 'desc' }
      }
    }
  })

  if (!author) notFound()

  const isLoggedIn = !!session?.user
  const isFollowing = isLoggedIn ? author.followers.some(f => f.id === session.user?.id) : false
  const followersCount = author.role === "ADMIN" ? author.followers.length + 1700 : author.followers.length

  return (
    <>
      <Navbar solid={true} />
      
      <main className="author-page-wrapper">
        <div className="author-cover-banner"></div>

        <div className="container author-main-content">
          <div className="author-top-section">
            <div className="author-avatar-wrapper">
              <img 
                src={author.image || `https://ui-avatars.com/api/?name=${author.name}&background=1a5d43&color=fff&size=400`} 
                alt={author.name || "Author"} 
                className="author-avatar-img"
              />
            </div>

            <div className="author-details-wrapper">
              <div className="author-info-primary">
                <div className="author-name-row">
                  <h1>{author.name}</h1>
                  <span className="author-badge">
                    {author.role === "ADMIN" ? "PEMIMPIN REDAKSI" : "JURNALIS"} ✦
                  </span>
                </div>
                <p className="author-bio">
                  {author.bio || author.address || "Jurnalis Berdedikasi di Flux News. Ahli dalam menyusun narasi mendalam yang mencerahkan pikiran pembaca dan menginspirasi banyak orang."}
                </p>
                
                <div className="author-actions">
                  <FollowButton targetId={author.id} initialIsFollowing={isFollowing} isLoggedIn={isLoggedIn} />
                  {author.email && (
                    <a href={`mailto:${author.email}`} className="btn-message" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
                      Hubungi via Email
                    </a>
                  )}
                </div>
              </div>

              <div className="author-stats-container">
                <div className="stat-item">
                  <span className="stat-label">Total Artikel</span>
                  <span className="stat-value">{author.articles.length}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Pengikut</span>
                  <span className="stat-value">{followersCount.toLocaleString()}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Bergabung</span>
                  <span className="stat-value">{new Date(author.createdAt).getFullYear()}</span>
                </div>
              </div>
            </div>
          </div>

          <AuthorTabsClient articles={author.articles} />
        </div>
      </main>

      <Footer />
    </>
  )
}
