"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function updateAction(articleId: string, formData: FormData) {
  const session = await auth()
  if (!session?.user) throw new Error("Unauthorized")

  const article = await prisma.article.findUnique({ where: { id: articleId } })
  if (!article) throw new Error("Article not found")
  if (session.user.role !== "ADMIN" && article.authorId !== session.user.id) {
    throw new Error("Unauthorized")
  }

  const title = formData.get("title") as string
  const categoryId = formData.get("categoryId") as string
  const published = formData.get("published") === "true"
  const content = formData.get("content") as string
  const image = formData.get("image") as string || article.image

  const plainText = content.replace(/<[^>]*>?/gm, '')
  const excerpt = plainText.substring(0, 150) + (plainText.length > 150 ? "..." : "")

  await prisma.article.update({
    where: { id: articleId },
    data: {
      title,
      content,
      published,
      excerpt,
      image,
      categoryId
    }
  })

  revalidatePath("/dashboard/articles")
  revalidatePath(`/article/${article.slug}`)
  revalidatePath("/")
}
