"use server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"
import { sendOtpEmail } from "@/lib/mailjet"

export async function registerAction(prevState: any, formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  if (!email || !password) return { error: "Email dan Password wajib diisi" }

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
     return { error: "Email sudah terdaftar. Silakan gunakan email lain atau Login." }
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  // Hanya email spesifik yang otomatis mendapat role ADMIN
  let assignedRole = "USER";
  if (email.toLowerCase() === "aldinprogrammer@gmail.com") {
    assignedRole = "ADMIN";
  }

  // Create User with emailVerified = null
  await prisma.user.create({
    data: { 
      name, 
      email, 
      password: hashedPassword,
      role: assignedRole
    }
  })

  // Generate 6 digit OTP
  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now

  // Save to VerificationToken table
  // Since identifier + token is unique, we can safely create or update if we use a different structure.
  // But standard Auth.js schema requires unique token.
  await prisma.verificationToken.create({
    data: {
      identifier: email,
      token: otpCode,
      expires: expiresAt
    }
  })

  // Send Email via Mailjet
  const emailSent = await sendOtpEmail(email, otpCode, name);

  if (!emailSent) {
    // Optionally we can log it, but we still redirect to verify page and let them request again.
    console.error("Gagal mengirim email OTP ke:", email);
  }

  // Redirect ke halaman verifikasi OTP
  redirect(`/verify?email=${encodeURIComponent(email)}`)
}

export async function googleRegisterAction() {
  // Google login is inherently verified, we don't need OTP for OAuth
  const { signIn } = await import("@/lib/auth");
  await signIn("google", { redirectTo: "/dashboard" })
}
