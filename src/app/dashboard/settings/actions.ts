"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import bcrypt from "bcryptjs"

export async function updateProfile(formData: FormData) {
  const session = await auth()
  if (!session?.user) throw new Error("Unauthorized")

  const name = formData.get("name") as string
  const username = formData.get("username") as string
  const address = formData.get("address") as string
  const bio = formData.get("bio") as string
  const image = formData.get("image") as string

  if (username) {
    const existing = await prisma.user.findUnique({ where: { username } })
    if (existing && existing.id !== session.user.id) {
      throw new Error("Username sudah dipakai")
    }
  }

  await prisma.user.update({
    where: { id: session.user.id },
    data: { name, username: username || null, address, bio, image }
  })

  await prisma.notification.create({
    data: {
      userId: session.user.id,
      title: "Profil Diperbarui",
      message: "Anda baru saja memperbarui informasi profil atau foto Anda."
    }
  })
  
  revalidatePath("/dashboard/settings")
  revalidatePath("/dashboard")
}

export async function updatePassword(formData: FormData) {
  const session = await auth()
  if (!session?.user) return { error: "Unauthorized" }

  const oldPassword = formData.get("oldPassword") as string
  const newPassword = formData.get("newPassword") as string
  const confirmPassword = formData.get("confirmPassword") as string

  if (newPassword !== confirmPassword) {
    return { error: "Konfirmasi password baru tidak cocok" }
  }

  const user = await prisma.user.findUnique({ where: { id: session.user.id } })
  if (!user || !user.password) {
    return { error: "User tidak memiliki password (login via Google/GitHub?)" }
  }

  const isValid = await bcrypt.compare(oldPassword, user.password)
  if (!isValid) {
    return { error: "Password lama salah" }
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10)
  await prisma.user.update({
    where: { id: session.user.id },
    data: { password: hashedPassword }
  })

  await prisma.notification.create({
    data: {
      userId: session.user.id,
      title: "Keamanan Akun",
      message: "Kata sandi Anda telah berhasil diubah."
    }
  })

  return { success: true }
}
