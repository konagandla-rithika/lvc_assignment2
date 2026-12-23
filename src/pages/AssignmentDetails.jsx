import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useAssignments } from '../hooks/useAssignments'
import { validateSubmission } from '../utils/validation'

export default function AssignmentDetails() {
  const { assignmentId } = useParams()
  const { user } = useAuth()
  const { assignments, loading, error } = useAssignments()
  const [form, setForm] = useState({ answer: '', link: '' })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  if (loading) return <p>Loading...</p>
  if (error) return <p className="error">Error: {error}</p>
  const item = assignments.find(a => a.id === assignmentId)
  if (!item) return <p>Assignment not found.</p>

  const change = e => { setDone(false); setForm({ ...form, [e.target.name]: e.target.value }) }

  function submit(e) {
    e.preventDefault()
    const errs = validateSubmission(form)
    setErrors(errs)
    setDone(Object.keys(errs).length === 0)
  }

  return (
    <div>
      <h1>{item.title}</h1>
      <p>Due: {item.due}</p>
      <p>{item.description}</p>
      {user.role === 'student' && (
        <form onSubmit={submit}>
          <textarea name="answer" value={form.answer} onChange={change} placeholder="Your answer" />
          {errors.answer && <span className="error">{errors.answer}</span>}
          <input name="link" value={form.link} onChange={change} placeholder="GitHub link (optional)" />
          {errors.link && <span className="error">{errors.link}</span>}
          <button>Submit</button>
          {done && <p>Submitted (demo only).</p>}
        </form>
      )}
      <Link to="/dashboard/assignments">← Back</Link>
    </div>
  )
}
