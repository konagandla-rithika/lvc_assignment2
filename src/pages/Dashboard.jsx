import { useState, useEffect } from 'react'
import { useThrottle } from '../hooks/useThrottle'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()
  const [scrollY, setScrollY] = useState(0)
  const throttled = useThrottle(scrollY, 500)

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const max = document.body.scrollHeight - window.innerHeight
  const progress = max > 0 ? Math.min(100, Math.round((throttled / max) * 100)) : 0

  return (
    <div style={{ height: '200vh' }}>
      <h1>Welcome, {user.name}</h1>
      <div className="sticky">
        <p>Scroll position: {Math.round(throttled)}px | Scroll Progress: {progress}%</p>
        <progress value={progress} max="100" />
      </div>
    </div>
  )
}
