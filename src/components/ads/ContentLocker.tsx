"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import AdBanner from "./AdBanner"

type ContentLockerProps = {
  firstHalf: string;
  secondHalf: string;
  relatedArticleTitle?: string;
  relatedArticleSlug?: string;
  relatedArticleExcerpt?: string;
  directLinkUrl: string;
}

export default function ContentLocker({ 
  firstHalf, 
  secondHalf, 
  relatedArticleTitle, 
  relatedArticleSlug, 
  relatedArticleExcerpt,
  directLinkUrl 
}: ContentLockerProps) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (isUnlocked || !secondHalf) return;
    
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setShowButton(true);
    }
  }, [countdown, isUnlocked, secondHalf]);

  const handleUnlock = () => {
    if (directLinkUrl && directLinkUrl !== '#') {
      window.open(directLinkUrl, '_blank');
    }
    setIsUnlocked(true);
  };

  return (
    <div className="content-locker-wrapper">
      {/* Bagian Atas Artikel (Selalu Terbuka) */}
      <article className="article-content" dangerouslySetInnerHTML={{ __html: firstHalf }} />
      
      {secondHalf && !isUnlocked ? (
        <div className="locker-overlay" style={{
          position: 'relative',
          padding: '4rem 2rem 3rem',
          marginTop: '-4rem',
          background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 40%, rgba(255,255,255,1) 100%)',
          textAlign: 'center',
          borderBottom: '1px solid var(--color-border)',
          zIndex: 10
        }}>
          <div style={{
            maxWidth: '400px',
            margin: '0 auto',
            padding: '2rem',
            backgroundColor: '#f8fafc',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
          }}>
            <h3 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.25rem', color: '#111827' }}>
              Lanjutkan Membaca Artikel
            </h3>
            
            {showButton ? (
              <button 
                onClick={handleUnlock}
                style={{
                  width: '100%',
                  padding: '1rem',
                  backgroundColor: 'var(--color-brand)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
              >
                <span>Continue Reading</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            ) : (
              <div style={{ padding: '1rem', backgroundColor: '#e2e8f0', borderRadius: '8px', color: '#475569', fontWeight: 600 }}>
                Menyiapkan artikel dalam {countdown} detik...
              </div>
            )}
            
            <p style={{ margin: '1rem 0 0', fontSize: '0.75rem', color: '#64748b' }}>
              Mendukung jurnalisme independen Flux News.
            </p>
          </div>
        </div>
      ) : secondHalf ? (
        <>
          {/* Iklan Banner In-Article */}
          <AdBanner />

          {/* Artikel Terkait di Tengah */}
          {relatedArticleTitle && relatedArticleSlug && (
            <div style={{ margin: '3rem 0', padding: '1.5rem 2rem', backgroundColor: '#f8fafc', borderRadius: '12px', borderLeft: '4px solid #111827' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#111827', textTransform: 'uppercase', letterSpacing: '1px' }}>BACA JUGA</span>
              <h4 style={{ marginTop: '0.5rem', marginBottom: '0.5rem', fontSize: '1.25rem', lineHeight: 1.4 }}>
                <Link href={`/article/${relatedArticleSlug}`} style={{ color: '#111827', textDecoration: 'none' }}>
                  {relatedArticleTitle}
                </Link>
              </h4>
              {relatedArticleExcerpt && (
                <p style={{ margin: 0, fontSize: '0.875rem', color: '#475569', lineHeight: 1.5 }}>
                  {relatedArticleExcerpt}
                </p>
              )}
            </div>
          )}

          {/* Sisa Artikel */}
          <article className="article-content" dangerouslySetInnerHTML={{ __html: secondHalf }} />
          
          {/* Iklan Banner Bottom */}
          <AdBanner />
        </>
      ) : null}
    </div>
  )
}
