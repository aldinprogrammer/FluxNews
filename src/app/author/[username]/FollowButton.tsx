"use client"

import { useState } from "react"
import { toggleFollow } from "../actions"

export default function FollowButton({ targetId, initialIsFollowing, isLoggedIn }: { targetId: string, initialIsFollowing: boolean, isLoggedIn: boolean }) {
  const [loading, setLoading] = useState(false)
  const [following, setFollowing] = useState(initialIsFollowing)

  const handleFollow = async () => {
    if (!isLoggedIn) {
      alert("Anda harus login ke akun Anda untuk dapat mengikuti jurnalis ini.")
      return
    }
    setLoading(true)
    const res = await toggleFollow(targetId)
    if (res?.error) {
      alert(res.error)
    } else {
      setFollowing(!following)
    }
    setLoading(false)
  }

  return (
    <button 
      onClick={handleFollow} 
      disabled={loading} 
      className="btn-follow" 
      style={{ backgroundColor: following ? '#4b5563' : '#111827', opacity: loading ? 0.7 : 1 }}
    >
      {loading ? "Memproses..." : following ? "✓ Diikuti" : "Ikuti Penulis"}
    </button>
  )
}
