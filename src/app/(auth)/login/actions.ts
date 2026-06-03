"use server"
import { signIn } from "@/lib/auth"
import { AuthError } from "next-auth"

export async function loginAction(formData: FormData) {
  try {
    await signIn("credentials", formData)
  } catch (error) {
    if (error instanceof AuthError) {
      // Kita kembalikan string agar form tidak crash
      return "Login gagal. Periksa kembali email dan password Anda." 
    }
    // Lempar kembali error (wajib untuk Next.js redirect internal)
    throw error
  }
}
