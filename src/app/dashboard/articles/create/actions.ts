"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function createAction(formData: FormData) {
  const session = await auth()
  if (!session?.user) throw new Error("Unauthorized")

  const title = formData.get("title") as string
  let categoryId = formData.get("categoryId") as string
  const published = formData.get("published") === "true"
  const content = formData.get("content") as string
  const image = formData.get("image") as string || null
  
  if (!categoryId) {
    // Cari kategori Umum, jika tidak ada, buat.
    let defaultCat = await prisma.category.findUnique({ where: { slug: 'umum' } })
    if (!defaultCat) {
      defaultCat = await prisma.category.create({
        data: { name: 'Umum', slug: 'umum' }
      })
    }
    categoryId = defaultCat.id
  }

  // Buat URL slug dari judul
  let slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
  
  // Pastikan slug unik
  const existing = await prisma.article.findUnique({ where: { slug } })
  if (existing) {
    slug = slug + "-" + Date.now()
  }

  // Generate excerpt dari content HTML (hapus tag HTML)
  const plainText = content.replace(/<[^>]*>?/gm, '')
  const excerpt = plainText.substring(0, 150) + (plainText.length > 150 ? "..." : "")

  // Simpan ke database
  await prisma.article.create({
    data: {
      title,
      slug,
      content,
      published,
      excerpt,
      image,
      authorId: session.user.id,
      categoryId: categoryId
    }
  })

  revalidatePath("/dashboard/articles")
}
