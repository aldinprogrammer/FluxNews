"use client"
import { useState } from "react"
import { subscribeNewsletter } from "./actions"

export default function NewsletterForm() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [isSuccess, setIsSuccess] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setMessage("")
    setIsSuccess(false)

    const formData = new FormData(e.currentTarget)
    const result = await subscribeNewsletter(formData)

    if (result.error) {
      setMessage(result.error)
    } else if (result.success) {
      setIsSuccess(true)
      setMessage("Terima kasih telah berlangganan!")
      ;(e.target as HTMLFormElement).reset()
    }
    setLoading(false)
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <input type="email" name="email" placeholder="Masukkan email Anda" required />
        <button type="submit" disabled={loading} className="btn btn-white">
          {loading ? "..." : "Langganan"}
        </button>
      </div>
      {message && (
        <span style={{ fontSize: '0.75rem', color: isSuccess ? '#34d399' : '#f87171' }}>{message}</span>
      )}
    </form>
  )
}
