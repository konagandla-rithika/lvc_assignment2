import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useAssignments } from '../hooks/useAssignments'
import { useDebounce } from '../hooks/useDebounce'
import { useThrottle } from '../hooks/useThrottle'

export default function Assignments() {
  const { user } = useAuth()
  const { assignments, save, loading, error } = useAssignments()
  const [query, setQuery] = useState('')
  const [title, setTitle] = useState('')
  const [scrollY, setScrollY] = useState(0)
  const search = useDebounce(query)
  const position = useThrottle(scrollY)

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (loading) return <p>Loading assignments...</p>
  if (error) return <p className="error">Error: {error}</p>

  function add(e) {
    e.preventDefault()
    if (!title.trim()) return
    save([...assignments, { id: String(Date.now()), title: title.trim(), due: 'Not set', description: 'Added by admin.' }])
    setTitle('')
  }

  return (
    <div>
      <h1>Assignments</h1>
      <p>Scroll position: {Math.round(position)}px</p>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search assignments..." />
      {user.role === 'admin' && (
        <form onSubmit={add}>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="New assignment title" />
          <button>Add</button>
        </form>
      )}
      {assignments.filter(a => a.title.toLowerCase().includes(search.toLowerCase())).map(a => (
        <div className="card" key={a.id}>
          <Link to={`/dashboard/assignments/${a.id}`}>{a.title}</Link>
          {user.role === 'admin' && <button onClick={() => save(assignments.filter(x => x.id !== a.id))}>Delete</button>}
        </div>
      ))}
    </div>
  )
}
