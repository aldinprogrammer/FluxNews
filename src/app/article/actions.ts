"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function likeArticle(articleId: string, slug: string) {
  await prisma.article.update({
    where: { id: articleId },
    data: { likes: { increment: 1 } }
  })
  
  revalidatePath(`/article/${slug}`)
  revalidatePath("/") // revalidate homepage as well if needed
  
  return { success: true }
}
