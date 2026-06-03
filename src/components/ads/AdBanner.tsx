"use client"
import { useEffect, useRef } from "react"

export default function AdBanner() {
  const bannerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // This is where Adsterra or Monetag banner scripts would be initialized
    // Since we don't have the real script yet, we just render a placeholder
    // that is safe for SSR/Hydration.
  }, [])

  return (
    <div 
      ref={bannerRef}
      className="ad-container" 
      style={{ 
        width: '100%', 
        minHeight: '250px', 
        backgroundColor: '#f3f4f6', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        margin: '2rem 0',
        borderRadius: '8px',
        color: '#9ca3af',
        fontSize: '0.875rem',
        border: '1px dashed #d1d5db'
      }}
    >
      [Advertisement Space - 300x250]
    </div>
  )
}
