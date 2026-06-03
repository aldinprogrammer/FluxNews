"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function deleteComment(id: string) {
  const session = await auth()
  if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized")

  await prisma.comment.delete({ where: { id } })
  revalidatePath("/dashboard/comments")
  // Asumsi artikel public page revalidation tidak urgent karena revalidate time bisa saja diatur global
}
