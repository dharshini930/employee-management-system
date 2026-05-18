import api from './api'

export const employeeService = {
  getAll: (page = 0, size = 10, sortBy = 'id', direction = 'asc', search = '') =>
    api.get('/employees', { params: { page, size, sortBy, direction, search } }),
  getById: (id) => api.get(`/employees/${id}`),
  create: (data) => api.post('/employees', data),
  update: (id, data) => api.put(`/employees/${id}`, data),
  delete: (id) => api.delete(`/employees/${id}`),
}

export const departmentService = {
  getAll: () => api.get('/departments'),
  getById: (id) => api.get(`/departments/${id}`),
  create: (data) => api.post('/departments', data),
  update: (id, data) => api.put(`/departments/${id}`, data),
  delete: (id) => api.delete(`/departments/${id}`),
}

export const dashboardService = {
  getStats: () => api.get('/dashboard/stats'),
}
