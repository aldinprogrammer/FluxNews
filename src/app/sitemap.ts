import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://flux.ruangmaju.net'

  // Halaman Statis
  const staticRoutes = [
    '',
    '/about',
    '/team',
    '/career',
    '/contact',
    '/faq',
    '/guidelines',
    '/privacy',
    '/terms'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  // Artikel Dinamis
  const articles = await prisma.article.findMany({
    where: { published: true },
    select: { slug: true, updatedAt: true },
    orderBy: { updatedAt: 'desc' },
  })

  const articleRoutes = articles.map((article) => ({
    url: `${baseUrl}/article/${article.slug}`,
    lastModified: article.updatedAt,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  // Author Dinamis
  const authors = await prisma.user.findMany({
    where: { role: { in: ['AUTHOR', 'ADMIN'] } },
    select: { username: true, id: true, updatedAt: true },
  })

  const authorRoutes = authors.map((author) => ({
    url: `${baseUrl}/author/${author.username || author.id}`,
    lastModified: author.updatedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Return All
  return [...staticRoutes, ...articleRoutes, ...authorRoutes]
}
