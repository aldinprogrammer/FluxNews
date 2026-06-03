"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function deleteArticle(articleId: string) {
  const session = await auth()
  if (!session?.user) return { error: "Unauthorized" }

  const article = await prisma.article.findUnique({ where: { id: articleId } })
  if (!article) return { error: "Artikel tidak ditemukan" }
  
  if (session.user.role !== "ADMIN" && article.authorId !== session.user.id) {
    return { error: "Anda tidak berhak menghapus artikel ini" }
  }

  await prisma.article.delete({ where: { id: articleId } })
  
  revalidatePath("/dashboard/articles")
  revalidatePath("/")
  return { success: true }
}
