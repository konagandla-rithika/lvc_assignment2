import { Outlet, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function DashboardLayout() {
  const { user } = useAuth()
  return (
    <div className="layout">
      <nav>
        <NavLink to="/dashboard" end>Home</NavLink>
        <NavLink to="/dashboard/profile">Profile</NavLink>
        <NavLink to="/dashboard/courses">Courses</NavLink>
        {user.role !== 'teacher' && <NavLink to="/dashboard/assignments">Assignments</NavLink>}
        <NavLink to="/dashboard/notifications">Notifications</NavLink>
        <NavLink to="/dashboard/settings">Settings</NavLink>
      </nav>
      <main><Outlet /></main>
    </div>
  )
}
