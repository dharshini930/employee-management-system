import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setError(''); setLoading(true)
    try {
      await login(form.email, form.password)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Check credentials.')
    } finally { setLoading(false) }
  }

  return (
    <div className="login-container d-flex align-items-center justify-content-center p-3">
      <div className="w-100" style={{ maxWidth: '420px' }}>
        <div className="text-center mb-4">
          <i className="bi bi-building-fill text-white" style={{ fontSize: '3rem' }} />
          <h2 className="text-white fw-bold mt-2">Employee Management</h2>
          <p className="text-white-50">Sign in to your account</p>
        </div>

        <div className="card login-card border-0">
          <div className="card-body p-4">
            {error && <div className="alert alert-danger py-2"><i className="bi bi-exclamation-triangle me-2" />{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Email address</label>
                <div className="input-group">
                  <span className="input-group-text"><i className="bi bi-envelope" /></span>
                  <input type="email" className="form-control" name="email"
                    placeholder="admin@ems.com" value={form.email} onChange={handleChange} required />
                </div>
              </div>
              <div className="mb-4">
                <label className="form-label fw-semibold">Password</label>
                <div className="input-group">
                  <span className="input-group-text"><i className="bi bi-lock" /></span>
                  <input type="password" className="form-control" name="password"
                    placeholder="••••••••" value={form.password} onChange={handleChange} required />
                </div>
              </div>
              <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
                {loading ? <><span className="spinner-border spinner-border-sm me-2" />Signing in...</> : 'Sign In'}
              </button>
            </form>
            <hr className="my-3" />
            <p className="text-center mb-0 text-muted" style={{ fontSize: '0.9rem' }}>
              Don't have an account? <Link to="/register" className="text-primary fw-semibold">Register</Link>
            </p>
            <div className="alert alert-info mt-3 py-2 mb-0" style={{ fontSize: '0.8rem' }}>
              <strong>Demo:</strong> Register as ADMIN to access all features
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
