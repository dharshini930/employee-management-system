import React, { useState, useEffect } from 'react'
import { departmentService } from '../../services/employeeService'
import { useAuth } from '../../context/AuthContext'

const initialForm = { name: '', description: '', location: '' }

const DepartmentList = () => {
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editDept, setEditDept] = useState(null)
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState(null)
  const { isAdmin, isManager } = useAuth()

  const load = () => {
    setLoading(true)
    departmentService.getAll()
      .then(r => setDepartments(r.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const openModal = (dept = null) => {
    setEditDept(dept)
    setForm(dept ? { name: dept.name, description: dept.description || '', location: dept.location || '' } : initialForm)
    setError('')
    setShowModal(true)
  }

  const handleSubmit = async e => {
    e.preventDefault(); setSaving(true); setError('')
    try {
      if (editDept) await departmentService.update(editDept.id, form)
      else await departmentService.create(form)
      setShowModal(false); load()
    } catch (err) { setError(err.response?.data?.message || 'Save failed') }
    finally { setSaving(false) }
  }

  const handleDelete = async () => {
    try { await departmentService.delete(deleteId); setDeleteId(null); load() }
    catch (err) { alert(err.response?.data?.message || 'Delete failed') }
  }

  const bgColors = ['bg-primary', 'bg-success', 'bg-warning', 'bg-danger', 'bg-info', 'bg-secondary']

  return (
    <div>
      <div className="page-header d-flex justify-content-between align-items-center flex-wrap gap-2">
        <div>
          <h4 className="fw-bold mb-1">Departments</h4>
          <p className="text-muted mb-0">{departments.length} departments in the organization</p>
        </div>
        {isManager() && (
          <button className="btn btn-primary" onClick={() => openModal()}>
            <i className="bi bi-building-add me-2" />Add Department
          </button>
        )}
      </div>

      <div className="px-4">
        {loading ? (
          <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
        ) : departments.length === 0 ? (
          <div className="content-card p-5 text-center text-muted">
            <i className="bi bi-building fs-1 d-block mb-2 opacity-25" />
            No departments yet. Create your first one!
          </div>
        ) : (
          <div className="row g-3">
            {departments.map((dept, idx) => (
              <div key={dept.id} className="col-sm-6 col-lg-4">
                <div className="content-card p-4 h-100">
                  <div className="d-flex align-items-start justify-content-between mb-3">
                    <div className={`stat-icon ${bgColors[idx % bgColors.length]} bg-opacity-10`} style={{ borderRadius: '12px' }}>
                      <i className={`bi bi-building ${bgColors[idx % bgColors.length].replace('bg-', 'text-')} fs-4`} />
                    </div>
                    {isManager() && (
                      <div className="dropdown">
                        <button className="btn btn-sm btn-light" data-bs-toggle="dropdown">
                          <i className="bi bi-three-dots-vertical" />
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end shadow">
                          <li><button className="dropdown-item" onClick={() => openModal(dept)}><i className="bi bi-pencil me-2" />Edit</button></li>
                          {isAdmin() && <li><button className="dropdown-item text-danger" onClick={() => setDeleteId(dept.id)}><i className="bi bi-trash me-2" />Delete</button></li>}
                        </ul>
                      </div>
                    )}
                  </div>
                  <h5 className="fw-bold mb-1">{dept.name}</h5>
                  <p className="text-muted mb-2" style={{ fontSize: '0.85rem' }}>
                    {dept.description || <em className="opacity-50">No description</em>}
                  </p>
                  {dept.location && (
                    <p className="text-muted mb-0" style={{ fontSize: '0.8rem' }}>
                      <i className="bi bi-geo-alt me-1" />{dept.location}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header border-0">
                <h5 className="modal-title fw-bold">{editDept ? 'Edit Department' : 'New Department'}</h5>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  {error && <div className="alert alert-danger py-2">{error}</div>}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Department Name *</label>
                    <input className="form-control" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Description</label>
                    <textarea className="form-control" rows="3" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Location</label>
                    <input className="form-control" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="e.g. Chennai, Floor 3" />
                  </div>
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-light" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary px-4" disabled={saving}>
                    {saving ? <><span className="spinner-border spinner-border-sm me-2" />Saving...</> : 'Save'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: '400px' }}>
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-body text-center p-4">
                <i className="bi bi-exclamation-triangle text-danger fs-1 mb-3 d-block" />
                <h5 className="fw-bold">Delete Department?</h5>
                <p className="text-muted">This will not delete employees in this department.</p>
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

export default DepartmentList
