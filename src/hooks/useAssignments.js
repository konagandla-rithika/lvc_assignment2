import { useState } from 'react'
import { useFetch } from './useFetch'

// keeps admin changes in localStorage
export function useAssignments() {
  const { data, loading, error } = useFetch('/api/assignments.json')
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('assignments')))
  function save(list) {
    setSaved(list)
    localStorage.setItem('assignments', JSON.stringify(list))
  }
  return { assignments: saved ?? data, save, loading: !saved && loading, error: saved ? null : error }
}
