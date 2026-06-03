"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function addComment(formData: FormData) {
  const articleId = formData.get("articleId") as string
  const name = formData.get("name") as string
  const content = formData.get("content") as string
  const slug = formData.get("slug") as string

  if (!articleId || !name || !content) {
    throw new Error("Semua field harus diisi")
  }

  await prisma.comment.create({
    data: {
      guestName: name,
      content,
      articleId
    }
  })

  // Revalidasi cache halaman artikel agar komentar baru langsung muncul
  revalidatePath(`/article/${slug}`)
}
