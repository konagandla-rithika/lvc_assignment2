import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDebounce } from '../hooks/useDebounce'
import { useFetch } from '../hooks/useFetch'

export default function Courses() {
  const { data, loading, error } = useFetch('/api/courses.json')
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query)

  if (loading) return <p>Loading courses...</p>
  if (error) return <p className="error">Error: {error}</p>

  const filtered = data.filter(c => c.title.toLowerCase().includes(debounced.toLowerCase()))

  return (
    <div>
      <h1>Courses</h1>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search courses..." />
      {filtered.map(c => (
        <div className="card" key={c.id}><Link to={`/dashboard/courses/${c.id}`}>{c.title}</Link></div>
      ))}
    </div>
  )
}
