"use server"
import { prisma } from "@/lib/prisma"
import { signIn } from "@/lib/auth"
import { AuthError } from "next-auth"

export async function verifyOtpAction(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const otp = formData.get("otp") as string;

  if (!email || !otp) {
    return { error: "Data tidak lengkap. Silakan coba lagi." };
  }

  // Cari OTP di database
  const tokenRecord = await prisma.verificationToken.findFirst({
    where: {
      identifier: email,
      token: otp
    }
  });

  if (!tokenRecord) {
    return { error: "Kode verifikasi salah atau tidak ditemukan." };
  }

  // Cek apakah sudah kadaluarsa
  if (new Date() > tokenRecord.expires) {
    // Hapus token yang kadaluarsa
    await prisma.verificationToken.delete({
      where: { token: otp } // unique constraint allows this
    });
    return { error: "Kode verifikasi sudah kadaluarsa. Silakan minta kode baru di halaman Login." };
  }

  // OTP Valid! Tandai user sebagai terverifikasi
  await prisma.user.update({
    where: { email },
    data: { emailVerified: new Date() }
  });

  // Hapus token yang sudah terpakai
  await prisma.verificationToken.delete({
    where: { token: otp }
  });

  // Lakukan auto-login (memerlukan password asli yang tidak kita miliki di sini)
  // Tunggu, Credentials provider memerlukan password asli. Karena kita tidak bisa mendapatkan password dari form verifikasi (hanya OTP),
  // Kita tidak bisa auto-login secara langsung menggunakan "credentials" provider standar tanpa memodifikasinya.
  // Oleh karena itu, kita akan redirect ke halaman /login dengan pesan sukses!
  
  return { success: true };
}

export async function resendOtpAction(email: string) {
  if (!email) return { error: "Email tidak valid." };

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || user.emailVerified) return { error: "User tidak valid atau sudah terverifikasi." };

  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

  // Hapus token lama jika ada
  await prisma.verificationToken.deleteMany({ where: { identifier: email } });

  await prisma.verificationToken.create({
    data: { identifier: email, token: otpCode, expires: expiresAt }
  });

  const { sendOtpEmail } = await import("@/lib/mailjet");
  const emailSent = await sendOtpEmail(email, otpCode, user.name || "User");
  
  if (!emailSent) return { error: "Gagal menghubungi server email." };

  return { success: true };
}
