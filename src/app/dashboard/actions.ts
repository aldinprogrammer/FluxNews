"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function markNotificationRead(id: string) {
  const session = await auth()
  if (!session?.user) throw new Error("Unauthorized")

  await prisma.notification.update({
    where: { id, userId: session.user.id },
    data: { read: true }
  })

  revalidatePath("/dashboard")
}

export async function sendMessage(formData: FormData) {
  const session = await auth()
  if (!session?.user) throw new Error("Unauthorized")

  const receiverId = formData.get("receiverId") as string
  const subject = formData.get("subject") as string
  const content = formData.get("content") as string

  if (!receiverId || !subject || !content) {
    throw new Error("Semua kolom pesan harus diisi")
  }

  await prisma.message.create({
    data: {
      senderId: session.user.id,
      receiverId,
      subject,
      content
    }
  })

  // Trigger notifikasi untuk penerima
  await prisma.notification.create({
    data: {
      userId: receiverId,
      title: "Pesan Baru",
      message: `Anda menerima pesan internal baru dengan subjek: "${subject}"`
    }
  })

  revalidatePath("/dashboard/inbox")
}

export async function markMessageRead(id: string) {
  const session = await auth()
  if (!session?.user) throw new Error("Unauthorized")

  await prisma.message.update({
    where: { id, receiverId: session.user.id },
    data: { read: true }
  })

  revalidatePath("/dashboard/inbox")
}
