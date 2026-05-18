import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../../services/api'

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'EMPLOYEE' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setError(''); setLoading(true)
    try {
      await api.post('/auth/register', form)
      setSuccess('Account created! Redirecting to login...')
      setTimeout(() => navigate('/login'), 1500)
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="login-container d-flex align-items-center justify-content-center p-3">
      <div className="w-100" style={{ maxWidth: '420px' }}>
        <div className="text-center mb-4">
          <i className="bi bi-person-plus-fill text-white" style={{ fontSize: '3rem' }} />
          <h2 className="text-white fw-bold mt-2">Create Account</h2>
          <p className="text-white-50">Join the EMS platform</p>
        </div>
        <div className="card login-card border-0">
          <div className="card-body p-4">
            {error && <div className="alert alert-danger py-2">{error}</div>}
            {success && <div className="alert alert-success py-2">{success}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Full Name</label>
                <input type="text" className="form-control" name="name"
                  placeholder="John Doe" value={form.name} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input type="email" className="form-control" name="email"
                  placeholder="john@example.com" value={form.email} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <input type="password" className="form-control" name="password"
                  placeholder="Minimum 6 characters" value={form.password} onChange={handleChange} required minLength="6" />
              </div>
              <div className="mb-4">
                <label className="form-label fw-semibold">Role</label>
                <select className="form-select" name="role" value={form.role} onChange={handleChange}>
                  <option value="EMPLOYEE">Employee</option>
                  <option value="MANAGER">Manager</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
                {loading ? <><span className="spinner-border spinner-border-sm me-2" />Creating...</> : 'Create Account'}
              </button>
            </form>
            <hr className="my-3" />
            <p className="text-center mb-0 text-muted" style={{ fontSize: '0.9rem' }}>
              Already have an account? <Link to="/login" className="text-primary fw-semibold">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
