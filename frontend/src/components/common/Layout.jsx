import React from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Sidebar = () => {
  const { user, logout, isAdmin, isManager } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div className="sidebar d-flex flex-column">
      <div className="p-4 border-bottom border-white border-opacity-10">
        <a className="brand-logo d-flex align-items-center gap-2 text-decoration-none">
          <i className="bi bi-building-fill text-info fs-4" />
          <span className="text-white fw-bold">EMS</span>
        </a>
        <p className="text-white-50 mb-0 mt-1" style={{ fontSize: '0.75rem' }}>Employee Management</p>
      </div>

      <nav className="flex-grow-1 py-3">
        <ul className="nav flex-column gap-1">
          <li className="nav-item">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <i className="bi bi-speedometer2" />Dashboard
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/employees" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <i className="bi bi-people-fill" />Employees
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/departments" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <i className="bi bi-building" />Departments
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="p-3 border-top border-white border-opacity-10">
        <div className="d-flex align-items-center gap-2 mb-2">
          <div className="avatar bg-info bg-opacity-25 text-info">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="text-white mb-0 fw-semibold" style={{ fontSize: '0.85rem' }}>{user?.name}</p>
            <p className="text-white-50 mb-0" style={{ fontSize: '0.75rem' }}>{user?.role}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="btn btn-sm btn-outline-light w-100">
          <i className="bi bi-box-arrow-right me-1" />Logout
        </button>
      </div>
    </div>
  )
}

const Layout = () => (
  <div>
    <Sidebar />
    <div className="main-content">
      <Outlet />
    </div>
  </div>
)

export default Layout
