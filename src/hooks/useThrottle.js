import { useState, useEffect, useRef } from 'react'

export function useThrottle(value, limit = 500) {
  const [throttled, setThrottled] = useState(value)
  const lastRan = useRef(Date.now())
  useEffect(() => {
    const timer = setTimeout(() => {
      setThrottled(value)
      lastRan.current = Date.now()
    }, Math.max(0, limit - (Date.now() - lastRan.current)))
    return () => clearTimeout(timer)
  }, [value, limit])
  return throttled
}
