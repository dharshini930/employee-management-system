import React, { useState, useEffect } from 'react'
import { dashboardService } from '../../services/employeeService'
import { useAuth } from '../../context/AuthContext'

const StatCard = ({ icon, iconBg, iconColor, title, value, subtitle }) => (
  <div className="col-sm-6 col-xl-3">
    <div className="stat-card">
      <div className="d-flex align-items-center gap-3">
        <div className={`stat-icon ${iconBg}`}>
          <i className={`bi ${icon} ${iconColor} fs-4`} />
        </div>
        <div>
          <p className="text-muted mb-0" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{title}</p>
          <h3 className="mb-0 fw-bold">{value}</h3>
          {subtitle && <p className="text-muted mb-0" style={{ fontSize: '0.75rem' }}>{subtitle}</p>}
        </div>
      </div>
    </div>
  </div>
)

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    dashboardService.getStats()
      .then(res => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '60vh' }}>
      <div className="spinner-border text-primary" />
    </div>
  )

  return (
    <div>
      <div className="page-header">
        <h4 className="fw-bold mb-1">Welcome back, {user?.name?.split(' ')[0]}! 👋</h4>
        <p className="text-muted mb-0">Here's what's happening in your organization today.</p>
      </div>

      <div className="px-4">
        <div className="row g-3 mb-4">
          <StatCard icon="bi-people-fill" iconBg="bg-primary bg-opacity-10" iconColor="text-primary"
            title="Total Employees" value={stats?.totalEmployees ?? 0} subtitle="Active workforce" />
          <StatCard icon="bi-building" iconBg="bg-success bg-opacity-10" iconColor="text-success"
            title="Departments" value={stats?.totalDepartments ?? 0} subtitle="Across the org" />
          <StatCard icon="bi-person-badge" iconBg="bg-warning bg-opacity-10" iconColor="text-warning"
            title="System Users" value={stats?.totalUsers ?? 0} subtitle="Platform accounts" />
          <StatCard icon="bi-graph-up-arrow" iconBg="bg-info bg-opacity-10" iconColor="text-info"
            title="New Hires" value={stats?.recentEmployees?.length ?? 0} subtitle="Recent additions" />
        </div>

        <div className="row g-3">
          <div className="col-lg-8">
            <div className="content-card p-4 h-100">
              <h6 className="fw-bold mb-3">Recent Employees</h6>
              {stats?.recentEmployees?.length > 0 ? (
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Position</th>
                        <th>Department</th>
                        <th>Hire Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.recentEmployees.map(emp => (
                        <tr key={emp.id}>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <div className="avatar bg-primary bg-opacity-10 text-primary" style={{ fontSize: '0.75rem' }}>
                                {emp.firstName[0]}{emp.lastName[0]}
                              </div>
                              {emp.firstName} {emp.lastName}
                            </div>
                          </td>
                          <td className="text-muted">{emp.position}</td>
                          <td>{emp.department?.name || <span className="text-muted">-</span>}</td>
                          <td className="text-muted">{emp.hireDate}</td>
                          <td>
                            <span className={`badge-status ${emp.status === 'ACTIVE' ? 'bg-success bg-opacity-10 text-success' : 'bg-warning bg-opacity-10 text-warning'}`}>
                              {emp.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-5 text-muted">
                  <i className="bi bi-people fs-1 d-block mb-2 opacity-25" />
                  No employees added yet
                </div>
              )}
            </div>
          </div>
          <div className="col-lg-4">
            <div className="content-card p-4 h-100">
              <h6 className="fw-bold mb-3">Quick Actions</h6>
              <div className="d-grid gap-2">
                <a href="/employees" className="btn btn-outline-primary text-start">
                  <i className="bi bi-person-plus me-2" />Add New Employee
                </a>
                <a href="/departments" className="btn btn-outline-success text-start">
                  <i className="bi bi-building-add me-2" />Add Department
                </a>
                <a href="/employees" className="btn btn-outline-secondary text-start">
                  <i className="bi bi-search me-2" />Search Employees
                </a>
              </div>
              <hr className="my-3" />
              <h6 className="fw-bold mb-2">Your Account</h6>
              <div className="d-flex align-items-center gap-2 p-2 rounded bg-light">
                <div className="avatar bg-primary text-white">{user?.name?.[0]}</div>
                <div>
                  <p className="mb-0 fw-semibold" style={{ fontSize: '0.85rem' }}>{user?.name}</p>
                  <p className="mb-0 text-muted" style={{ fontSize: '0.75rem' }}>{user?.role} · {user?.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
