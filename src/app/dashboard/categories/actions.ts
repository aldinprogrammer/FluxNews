"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function createCategory(formData: FormData) {
  const session = await auth()
  if (!session?.user || session.user.role !== "ADMIN") throw new Error("Unauthorized")

  const name = formData.get("name") as string
  if (!name) return

  let slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')

  const existing = await prisma.category.findUnique({ where: { slug } })
  if (existing) {
    slug = slug + "-" + Date.now()
  }

  await prisma.category.create({
    data: { name, slug }
  })

  revalidatePath("/dashboard/categories")
}

export async function deleteCategory(formData: FormData) {
  const session = await auth()
  if (!session?.user || session.user.role !== "ADMIN") throw new Error("Unauthorized")

  const id = formData.get("id") as string
  if (!id) return

  // Periksa apakah kategori sedang digunakan
  const category = await prisma.category.findUnique({
    where: { id },
    include: { _count: { select: { articles: true } } }
  })

  if (category && category._count.articles > 0) {
    // Idealnya dikirim error response ke frontend, 
    // tapi karena ini server action dasar kita fail silent (atau ubah jadi try/catch).
    console.error("Kategori memiliki artikel. Tidak bisa dihapus.")
    return
  }

  try {
    await prisma.category.delete({
      where: { id }
    })
  } catch (error) {
    console.error("Gagal menghapus kategori", error)
  }

  revalidatePath("/dashboard/categories")
}
