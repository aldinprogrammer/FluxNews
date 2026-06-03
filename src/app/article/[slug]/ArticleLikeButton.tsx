"use client"
import { useState, useEffect } from "react"
import { likeArticle } from "../actions"

export default function ArticleLikeButton({ articleId, slug, initialLikes }: { articleId: string, slug: string, initialLikes: number }) {
  const [likes, setLikes] = useState(initialLikes)
  const [hasLiked, setHasLiked] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Memeriksa local storage agar guest tidak bisa spam like
    const liked = localStorage.getItem(`liked_article_${articleId}`)
    if (liked) setHasLiked(true)
  }, [articleId])

  const handleLike = async (e: any) => {
    e.preventDefault()
    if (hasLiked) return
    
    setLoading(true)
    setLikes(prev => prev + 1)
    setHasLiked(true)
    localStorage.setItem(`liked_article_${articleId}`, "true")
    
    await likeArticle(articleId, slug)
    setLoading(false)
  }

  return (
    <button 
      onClick={handleLike} 
      disabled={hasLiked || loading}
      style={{ 
        display: 'inline-flex', alignItems: 'center', gap: '0.5rem', 
        padding: '0.5rem 1rem', borderRadius: '50px', 
        border: '1px solid var(--color-border)', 
        backgroundColor: hasLiked ? '#ec4899' : 'transparent',
        color: hasLiked ? 'white' : 'var(--color-text)',
        cursor: hasLiked ? 'default' : 'pointer',
        marginTop: '1rem',
        fontWeight: 600,
        transition: '0.2s',
        fontSize: '0.875rem'
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill={hasLiked ? "white" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
      </svg>
      {likes} Suka
    </button>
  )
}
