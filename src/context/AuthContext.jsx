import { createContext, useContext, useState } from 'react'

// CLASSROOM DEMO ONLY - never hardcode credentials in a real app
const DEMO_USERS = [
  { email: 'student@example.com', password: '123456', name: 'Alex', role: 'student' },
  { email: 'admin@example.com', password: 'admin123', name: 'Admin', role: 'admin' },
  { email: 'teacher@example.com', password: 'teacher123', name: 'Priya', role: 'teacher' },
]

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('studenthub_user')
    return saved ? JSON.parse(saved) : null
  })

  function login(email, password) {
    const found = DEMO_USERS.find(u => u.email === email && u.password === password)
    if (!found) throw new Error('Invalid credentials')
    const { password: _, ...safeUser } = found
    setUser(safeUser)
    localStorage.setItem('studenthub_user', JSON.stringify(safeUser))
  }

  function logout() {
    setUser(null)
    localStorage.removeItem('studenthub_user')
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}
