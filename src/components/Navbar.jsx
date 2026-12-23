import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  return (
    <header>
      <strong>StudentHub</strong>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      {user && <NavLink to="/dashboard">Dashboard</NavLink>}
      {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
      {user?.role === 'teacher' && <NavLink to="/teacher">Teacher</NavLink>}
      {user ? (
        <button onClick={() => { logout(); navigate('/login') }}>Logout</button>
      ) : (
        <><NavLink to="/login">Login</NavLink><NavLink to="/register">Register</NavLink></>
      )}
    </header>
  )
}
