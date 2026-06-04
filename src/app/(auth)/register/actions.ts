"use server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"

export async function registerAction(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  if (!email || !password) return { error: "Email dan Password wajib diisi" }

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
     return { error: "Email sudah terdaftar" }
  }

  const hashedPassword = await bcrypt.hash(password, 10)
  const userCount = await prisma.user.count()

  await prisma.user.create({
    data: { 
      name, 
      email, 
      password: hashedPassword,
      role: userCount === 0 ? "ADMIN" : "USER"
    }
  })

  redirect("/login")
}
