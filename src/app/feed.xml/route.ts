import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  const articles = await prisma.article.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
    take: 50,
    include: { author: true, category: true },
  })

  const baseUrl = 'https://flux.ruangmaju.net'

  const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
    <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
      <channel>
        <title>Flux News</title>
        <link>\${baseUrl}</link>
        <description>Flux News menyajikan berita jurnalisme independen, mendalam, dan terkini.</description>
        <language>id</language>
        <atom:link href="\${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
        <lastBuildDate>\${new Date().toUTCString()}</lastBuildDate>
        \${articles
          .map((article) => \`
            <item>
              <title><![CDATA[\${article.title}]]></title>
              <link>\${baseUrl}/article/\${article.slug}</link>
              <guid isPermaLink="true">\${baseUrl}/article/\${article.slug}</guid>
              <pubDate>\${new Date(article.createdAt).toUTCString()}</pubDate>
              <description><![CDATA[\${article.excerpt}]]></description>
              <category>\${article.category?.name || 'Uncategorized'}</category>
              <author>redaksi@flux.ruangmaju.net (\${article.author?.name || 'Redaksi'})</author>
            </item>
          \`)
          .join('')}
      </channel>
    </rss>`

  return new NextResponse(rssFeed.trim(), {
    headers: {
      'Content-Type': 'text/xml',
      'Cache-Control': 's-maxage=86400, stale-while-revalidate',
    },
  })
}
