"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { trackPageView } from "@/app/actions/analytics"

function generateSessionId() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}

export default function AnalyticsTracker() {
  const pathname = usePathname()

  useEffect(() => {
    // Jalankan hanya di sisi client
    if (typeof window !== "undefined") {
      // Abaikan request dari halaman admin/dashboard agar tidak merusak metrik
      if (pathname.startsWith("/dashboard")) return

      // Dapatkan atau buat Session ID unik
      let sessionId = sessionStorage.getItem("flux_session_id")
      if (!sessionId) {
        sessionId = generateSessionId()
        sessionStorage.setItem("flux_session_id", sessionId)
      }

      // Kirim data ke server (tanpa memblokir UI)
      trackPageView(pathname, sessionId)
    }
  }, [pathname])

  return null // Tidak merender apapun di layar
}
