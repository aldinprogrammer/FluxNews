import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
async function main() {
  const categories = await prisma.category.findMany({ include: { _count: { select: { articles: true } } } })
  console.log(categories.map(c => `${c.slug}: ${c._count.articles}`))
}
main()
