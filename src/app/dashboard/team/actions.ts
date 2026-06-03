"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function changeUserRole(userId: string, newRole: string) {
  const session = await auth()
  if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized")
  
  // Prevent admin from demoting themselves (failsafe)
  if (userId === session.user.id && newRole !== "ADMIN") {
    throw new Error("Anda tidak bisa menurunkan jabatan Anda sendiri!")
  }

  await prisma.user.update({
    where: { id: userId },
    data: { role: newRole }
  })
  
  revalidatePath("/dashboard/team")
}

export async function deleteUser(userId: string) {
  const session = await auth()
  if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized")
  if (userId === session.user.id) throw new Error("Anda tidak bisa menghapus diri sendiri!")

  // Check if user has articles
  const userStats = await prisma.user.findUnique({
    where: { id: userId },
    include: { _count: { select: { articles: true } } }
  })

  if (userStats && userStats._count.articles > 0) {
    throw new Error("Pengguna ini sudah memiliki artikel terpublikasi dan tidak boleh dihapus. Silakan turunkan perannya menjadi USER saja.")
  }

  await prisma.user.delete({ where: { id: userId } })
  revalidatePath("/dashboard/team")
}
