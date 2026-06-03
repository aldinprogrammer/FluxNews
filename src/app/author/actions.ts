"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function toggleFollow(targetId: string) {
  const session = await auth()
  if (!session?.user) return { error: "Anda harus login untuk menggunakan fitur ini." }

  if (session.user.id === targetId) return { error: "Anda tidak bisa mengikuti diri sendiri." }

  const target = await prisma.user.findUnique({
    where: { id: targetId },
    include: { followers: { select: { id: true } } }
  })

  if (!target) return { error: "Penulis tidak ditemukan." }

  const isFollowing = target.followers.some(f => f.id === session.user.id)

  if (isFollowing) {
    // Unfollow
    await prisma.user.update({
      where: { id: targetId },
      data: { followers: { disconnect: { id: session.user.id } } }
    })
  } else {
    // Follow
    await prisma.user.update({
      where: { id: targetId },
      data: { followers: { connect: { id: session.user.id } } }
    })
  }

  revalidatePath(`/author/${target.username || target.id}`)
  return { success: true }
}
