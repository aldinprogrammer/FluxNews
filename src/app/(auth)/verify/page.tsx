"use client"
import { useActionState, useEffect, useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { verifyOtpAction } from "./actions"
import Link from "next/link"
import "../auth.css"

function VerifyForm() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const email = searchParams.get("email") || ""
  
  const [state, formAction, isPending] = useActionState(verifyOtpAction, null)
  const [isSuccess, setIsSuccess] = useState(false)

  useEffect(() => {
    if (!email) {
      router.push("/register")
    }
  }, [email, router])

  useEffect(() => {
    if (state?.success) {
      setIsSuccess(true)
      // Tunggu 2 detik lalu redirect ke login
      const timer = setTimeout(() => {
        router.push("/login?verified=1")
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [state, router])

  if (isSuccess) {
    return (
      <div className="auth-container" style={{ justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: 'var(--color-background)' }}>
        <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', textAlign: 'center', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', maxWidth: '400px' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '2rem' }}>
            ✓
          </div>
          <h2 style={{ marginBottom: '1rem', color: 'var(--color-text)' }}>Email Terverifikasi!</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>Akun Anda sudah diaktifkan. Anda akan diarahkan ke halaman login dalam beberapa detik...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-container" style={{ justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: 'var(--color-background)' }}>
      <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', maxWidth: '400px', width: '100%' }}>
        <h2 style={{ marginBottom: '0.5rem', color: 'var(--color-text)', textAlign: 'center' }}>Verifikasi Email</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', textAlign: 'center', fontSize: '0.875rem' }}>
          Kami telah mengirimkan 6-digit kode OTP ke <strong>{email}</strong>. Silakan masukkan kode tersebut di bawah ini.
        </p>

        {state?.error && (
          <div style={{ padding: '0.75rem', marginBottom: '1.5rem', backgroundColor: '#fee2e2', color: '#b91c1c', borderRadius: '8px', fontSize: '0.875rem', fontWeight: 500, border: '1px solid #fecaca' }}>
            {state.error}
          </div>
        )}

        <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="hidden" name="email" value={email} />
          
          <input 
            type="text" 
            name="otp" 
            placeholder="Kode 6 Digit (Contoh: 123456)" 
            className="auth-input" 
            required 
            maxLength={6}
            pattern="[0-9]{6}"
            style={{ textAlign: 'center', fontSize: '1.25rem', letterSpacing: '0.25rem' }}
          />
          
          <button type="submit" className="auth-btn" disabled={isPending} style={{ marginTop: '0.5rem' }}>
            {isPending ? "Memverifikasi..." : "Verifikasi OTP"}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button 
            onClick={async () => {
              alert("Mengirim ulang OTP...");
              const res = await import('./actions').then(m => m.resendOtpAction(email));
              if (res.error) alert(res.error);
              else alert("OTP berhasil dikirim ulang! Silakan cek email Anda.");
            }} 
            style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', textDecoration: 'underline' }}
          >
            Kirim ulang kode OTP
          </button>
          <div>
            Salah email? <Link href="/register" style={{ color: 'var(--color-primary)' }}>Daftar ulang</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="auth-container" style={{ justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: 'var(--color-background)' }}>Loading...</div>}>
      <VerifyForm />
    </Suspense>
  )
}
