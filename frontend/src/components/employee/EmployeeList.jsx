import React, { useState, useEffect, useCallback } from 'react'
import { employeeService, departmentService } from '../../services/employeeService'
import { useAuth } from '../../context/AuthContext'

const statusColors = { ACTIVE: 'bg-success bg-opacity-10 text-success', INACTIVE: 'bg-danger bg-opacity-10 text-danger', ON_LEAVE: 'bg-warning bg-opacity-10 text-warning' }

const initialForm = { firstName: '', lastName: '', email: '', phone: '', position: '', salary: '', status: 'ACTIVE', departmentId: '' }

const EmployeeModal = ({ show, onClose, onSave, editEmployee, departments }) => {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (editEmployee) {
      setForm({
        firstName: editEmployee.firstName || '',
        lastName: editEmployee.lastName || '',
        email: editEmployee.email || '',
        phone: editEmployee.phone || '',
        position: editEmployee.position || '',
        salary: editEmployee.salary || '',
        status: editEmployee.status || 'ACTIVE',
        departmentId: editEmployee.department?.id || ''
      })
    } else { setForm(initialForm) }
    setError('')
  }, [editEmployee, show])

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault(); setSaving(true); setError('')
    try {
      const payload = {
        ...form,
        salary: parseFloat(form.salary),
        department: form.departmentId ? { id: parseInt(form.departmentId) } : null
      }
      delete payload.departmentId
      await onSave(payload)
      onClose()
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed')
    } finally { setSaving(false) }
  }

  if (!show) return null
  return (
    <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg">
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title fw-bold">{editEmployee ? 'Edit Employee' : 'Add New Employee'}</h5>
            <button className="btn-close" onClick={onClose} />
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {error && <div className="alert alert-danger py-2">{error}</div>}
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">First Name *</label>
                  <input className="form-control" name="firstName" value={form.firstName} onChange={handleChange} required />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Last Name *</label>
                  <input className="form-control" name="lastName" value={form.lastName} onChange={handleChange} required />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Email *</label>
                  <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Phone</label>
                  <input className="form-control" name="phone" value={form.phone} onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Position *</label>
                  <input className="form-control" name="position" value={form.position} onChange={handleChange} required />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Salary (₹) *</label>
                  <input type="number" className="form-control" name="salary" value={form.salary} onChange={handleChange} required min="0" />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Department</label>
                  <select className="form-select" name="departmentId" value={form.departmentId} onChange={handleChange}>
                    <option value="">-- Select Department --</option>
                    {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Status</label>
                  <select className="form-select" name="status" value={form.status} onChange={handleChange}>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                    <option value="ON_LEAVE">On Leave</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-footer border-0">
              <button type="button" className="btn btn-light" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary px-4" disabled={saving}>
                {saving ? <><span className="spinner-border spinner-border-sm me-2" />Saving...</> : 'Save Employee'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

const EmployeeList = () => {
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [pagination, setPagination] = useState({ page: 0, size: 10, total: 0, totalPages: 0 })
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('id')
  const [direction, setDirection] = useState('asc')
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editEmployee, setEditEmployee] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const { isManager, isAdmin } = useAuth()

  const loadEmployees = useCallback(async () => {
    setLoading(true)
    try {
      const res = await employeeService.getAll(pagination.page, pagination.size, sortBy, direction, search)
      setEmployees(res.data.content)
      setPagination(p => ({ ...p, total: res.data.totalElements, totalPages: res.data.totalPages }))
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }, [pagination.page, pagination.size, sortBy, direction, search])

  useEffect(() => { loadEmployees() }, [loadEmployees])
  useEffect(() => {
    departmentService.getAll().then(r => setDepartments(r.data)).catch(console.error)
  }, [])

  const handleSave = async (data) => {
    if (editEmployee) await employeeService.update(editEmployee.id, data)
    else await employeeService.create(data)
    loadEmployees()
  }

  const handleDelete = async () => {
    await employeeService.delete(deleteId)
    setDeleteId(null)
    loadEmployees()
  }

  const handleSort = (field) => {
    if (sortBy === field) setDirection(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortBy(field); setDirection('asc') }
  }

  const SortIcon = ({ field }) => sortBy !== field ? <i className="bi bi-chevron-expand ms-1 opacity-25" /> :
    direction === 'asc' ? <i className="bi bi-chevron-up ms-1" /> : <i className="bi bi-chevron-down ms-1" />

  return (
    <div>
      <div className="page-header d-flex justify-content-between align-items-center flex-wrap gap-2">
        <div>
          <h4 className="fw-bold mb-1">Employees</h4>
          <p className="text-muted mb-0">{pagination.total} total employees</p>
        </div>
        {isManager() && (
          <button className="btn btn-primary" onClick={() => { setEditEmployee(null); setShowModal(true) }}>
            <i className="bi bi-person-plus me-2" />Add Employee
          </button>
        )}
      </div>

      <div className="px-4">
        <div className="content-card p-3 mb-3">
          <div className="row g-2 align-items-center">
            <div className="col-md-5">
              <div className="input-group">
                <span className="input-group-text bg-white"><i className="bi bi-search text-muted" /></span>
                <input type="text" className="form-control border-start-0" placeholder="Search by name, email, position..."
                  value={search} onChange={e => { setSearch(e.target.value); setPagination(p => ({ ...p, page: 0 })) }} />
                {search && <button className="btn btn-outline-secondary" onClick={() => setSearch('')}><i className="bi bi-x" /></button>}
              </div>
            </div>
            <div className="col-md-3">
              <select className="form-select" value={pagination.size} onChange={e => setPagination(p => ({ ...p, size: +e.target.value, page: 0 }))}>
                <option value={5}>5 per page</option>
                <option value={10}>10 per page</option>
                <option value={25}>25 per page</option>
              </select>
            </div>
          </div>
        </div>

        <div className="content-card">
          {loading ? (
            <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
          ) : employees.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-people fs-1 d-block mb-2 opacity-25" />
              {search ? 'No employees match your search' : 'No employees yet. Add your first employee!'}
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead>
                  <tr>
                    <th onClick={() => handleSort('firstName')} style={{ cursor: 'pointer' }}>Name <SortIcon field="firstName" /></th>
                    <th>Email</th>
                    <th onClick={() => handleSort('position')} style={{ cursor: 'pointer' }}>Position <SortIcon field="position" /></th>
                    <th>Department</th>
                    <th onClick={() => handleSort('salary')} style={{ cursor: 'pointer' }}>Salary <SortIcon field="salary" /></th>
                    <th>Status</th>
                    <th>Hire Date</th>
                    {isManager() && <th>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {employees.map(emp => (
                    <tr key={emp.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div className="avatar bg-primary bg-opacity-10 text-primary" style={{ fontSize: '0.75rem' }}>
                            {emp.firstName[0]}{emp.lastName[0]}
                          </div>
                          <div>
                            <p className="mb-0 fw-semibold" style={{ fontSize: '0.9rem' }}>{emp.firstName} {emp.lastName}</p>
                            <p className="mb-0 text-muted" style={{ fontSize: '0.75rem' }}>{emp.phone || '—'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-muted" style={{ fontSize: '0.875rem' }}>{emp.email}</td>
                      <td>{emp.position}</td>
                      <td>{emp.department?.name || <span className="text-muted">—</span>}</td>
                      <td className="fw-semibold">₹{emp.salary?.toLocaleString()}</td>
                      <td><span className={`badge-status ${statusColors[emp.status] || ''}`}>{emp.status}</span></td>
                      <td className="text-muted" style={{ fontSize: '0.85rem' }}>{emp.hireDate}</td>
                      {isManager() && (
                        <td>
                          <div className="d-flex gap-1">
                            <button className="btn btn-sm btn-outline-primary" onClick={() => { setEditEmployee(emp); setShowModal(true) }}>
                              <i className="bi bi-pencil" />
                            </button>
                            {isAdmin() && (
                              <button className="btn btn-sm btn-outline-danger" onClick={() => setDeleteId(emp.id)}>
                                <i className="bi bi-trash" />
                              </button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {pagination.totalPages > 1 && (
            <div className="d-flex justify-content-between align-items-center p-3 border-top">
              <p className="mb-0 text-muted" style={{ fontSize: '0.85rem' }}>
                Page {pagination.page + 1} of {pagination.totalPages} ({pagination.total} records)
              </p>
              <nav>
                <ul className="pagination mb-0 pagination-sm">
                  <li className={`page-item ${pagination.page === 0 ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => setPagination(p => ({ ...p, page: p.page - 1 }))}>‹ Prev</button>
                  </li>
                  {[...Array(Math.min(5, pagination.totalPages))].map((_, i) => (
                    <li key={i} className={`page-item ${pagination.page === i ? 'active' : ''}`}>
                      <button className="page-link" onClick={() => setPagination(p => ({ ...p, page: i }))}>{i + 1}</button>
                    </li>
                  ))}
                  <li className={`page-item ${pagination.page >= pagination.totalPages - 1 ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => setPagination(p => ({ ...p, page: p.page + 1 }))}>Next ›</button>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>
      </div>

      <EmployeeModal show={showModal} onClose={() => setShowModal(false)} onSave={handleSave}
        editEmployee={editEmployee} departments={departments} />

      {deleteId && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: '400px' }}>
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-body text-center p-4">
                <i className="bi bi-exclamation-triangle text-danger fs-1 mb-3 d-block" />
                <h5 className="fw-bold">Delete Employee?</h5>
                <p className="text-muted">This action cannot be undone.</p>
                <div className="d-flex gap-2 justify-content-center mt-3">
                  <button className="btn btn-light px-4" onClick={() => setDeleteId(null)}>Cancel</button>
                  <button className="btn btn-danger px-4" onClick={handleDelete}>Delete</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default EmployeeList
