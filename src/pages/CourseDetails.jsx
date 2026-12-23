import { useParams, Link } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'

export default function CourseDetails() {
  const { courseId } = useParams()
  const { data, loading, error } = useFetch('/api/courses.json')
  if (loading) return <p>Loading...</p>
  if (error) return <p className="error">Error: {error}</p>
  const course = data.find(c => c.id === courseId)
  if (!course) return <p>Course not found.</p>
  return (
    <div>
      <h1>{course.title}</h1>
      <p>Instructor: {course.instructor}</p>
      <p>Course ID: {courseId}</p>
      <Link to="/dashboard/courses">← Back</Link>
    </div>
  )
}
