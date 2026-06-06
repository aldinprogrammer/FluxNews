import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import Comments from "@/components/article/Comments"
import { Metadata } from "next"
import Link from "next/link"
import ArticleLikeButton from "./ArticleLikeButton"
import ContentLocker from "@/components/ads/ContentLocker"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  
  const article = await prisma.article.findUnique({
    where: { slug }
  })

  if (!article) return { title: 'Not Found' }

  return {
    title: `${article.title} - Flux News`,
    description: article.excerpt || undefined,
    openGraph: {
      title: article.title,
      description: article.excerpt || undefined,
      type: 'article',
      publishedTime: article.createdAt.toISOString(),
      images: article.image ? [{ url: article.image }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt || undefined,
      images: article.image ? [article.image] : [],
    }
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  
  const article = await prisma.article.findUnique({
    where: { slug },
    include: {
      author: true,
      category: true,
      comments: {
        orderBy: { createdAt: 'desc' }
      }
    }
  })

  if (!article || !article.published) {
    notFound()
  }

  const relatedArticles = await prisma.article.findMany({
    where: { 
      categoryId: article.categoryId,
      id: { not: article.id },
      published: true
    },
    take: 1,
    orderBy: { createdAt: 'desc' }
  })
  const relatedArticle = relatedArticles.length > 0 ? relatedArticles[0] : null;

  let firstHalf = article.content;
  let secondHalf = "";
  
  const paragraphs = article.content.split('</p>');
  if (paragraphs.length >= 2) {
    let splitIndex = Math.floor((paragraphs.length - 1) / 2);
    if (splitIndex < 1) splitIndex = 1;
    
    firstHalf = paragraphs.slice(0, splitIndex).join('</p>') + '</p>';
    secondHalf = paragraphs.slice(splitIndex).join('</p>');
    
    if (secondHalf === "</p>") secondHalf = "";
  }

  const directLinks = [
    "https://omg10.com/4/11089204",
    "https://omg10.com/4/11108367"
  ];
  const randomDirectLink = directLinks[Math.floor(Math.random() * directLinks.length)];

  return (
    <>
      <Navbar solid={true} />
      
      <main className="container" style={{ paddingTop: '4rem', paddingBottom: '5rem', maxWidth: '800px' }}>
        <div className="article-header" style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <span className="badge" style={{ backgroundColor: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)', marginBottom: '1.5rem' }}>
            {article.category?.name || 'Umum'}
          </span>
          <h1 style={{ fontSize: '2.5rem', marginTop: '0', marginBottom: '1.5rem', lineHeight: 1.3 }}>
            {article.title}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
            <Link href={`/author/${article.author.username || article.author.id}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit' }}>
              <img 
                src={article.author.image || `https://ui-avatars.com/api/?name=${article.author.name || 'A'}&background=1a5d43&color=fff`} 
                alt={article.author.name || 'Author'} 
                style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <span style={{ fontWeight: 600, color: 'var(--color-text)', transition: '0.2s' }}>{article.author.name}</span>
            </Link>
            <span>•</span>
            <span>{new Date(article.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
        </div>

        <ContentLocker 
          firstHalf={firstHalf}
          secondHalf={secondHalf}
          relatedArticleTitle={relatedArticle?.title}
          relatedArticleSlug={relatedArticle?.slug}
          relatedArticleExcerpt={relatedArticle?.excerpt || undefined}
          directLinkUrl={randomDirectLink}
        />
        
        <hr style={{ margin: '4rem 0', border: 'none', borderTop: '1px solid var(--color-border)' }} />
        
        <div className="author-box" style={{ display: 'flex', gap: '1.5rem', padding: '2rem', backgroundColor: 'var(--color-surface)', borderRadius: '16px' }}>
          <Link href={`/author/${article.author.username || article.author.id}`}>
            <img 
              src={article.author.image || `https://ui-avatars.com/api/?name=${article.author.name || 'A'}&background=1a5d43&color=fff`} 
              alt={article.author.name || 'Author'} 
              style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover' }}
            />
          </Link>
          <div style={{ flex: 1 }}>
            <Link href={`/author/${article.author.username || article.author.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <h4 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', transition: 'color 0.2s' }}>Ditulis oleh {article.author.name}</h4>
            </Link>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>
              {article.author.bio || article.author.address || `${article.author.role === "ADMIN" ? "Pemimpin Redaksi" : "Jurnalis"} di Flux News yang berdedikasi menyajikan informasi berkualitas dan mencerahkan wawasan audiens.`}
            </p>
            <ArticleLikeButton articleId={article.id} slug={article.slug} initialLikes={article.likes} />
          </div>
        </div>

        <Comments articleId={article.id} slug={article.slug} initialComments={article.comments} />
      </main>

      <Footer />
    </>
  )
}
