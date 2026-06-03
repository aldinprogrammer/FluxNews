"use server"

import { prisma } from "@/lib/prisma"

export async function subscribeNewsletter(formData: FormData) {
  const email = formData.get("email") as string

  if (!email || !email.includes("@")) {
    return { error: "Email tidak valid" }
  }

  try {
    await prisma.newsletter.create({
      data: { email }
    })
    return { success: true }
  } catch (error) {
    // Unique constraint failed = already subscribed
    return { error: "Email ini sudah berlangganan!" }
  }
}
