"use server"
import { signIn } from "@/lib/auth"
import { AuthError } from "next-auth"

export async function loginAction(prevState: any, formData: FormData) {
  try {
    // Add redirectTo manually or it will fallback to the default
    formData.append("redirectTo", "/dashboard")
    await signIn("credentials", formData)
  } catch (error: any) {
    if (error?.cause?.err?.message === "UNVERIFIED") {
      return { error: "Akun Anda belum diverifikasi.", unverifiedEmail: formData.get("email")?.toString() }
    }
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { error: "Email atau password salah." }
        default:
          return { error: "Terjadi kesalahan saat login." }
      }
    }
    // Wajib di-throw ulang agar fitur redirect bawaan Next.js/NextAuth berfungsi
    throw error
  }
}

export async function googleLoginAction() {
  await signIn("google", { redirectTo: "/dashboard" })
}
