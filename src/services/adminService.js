import adminApi from './adminApi'

export const getDashboard = () => adminApi.get('/admin/dashboard').then((r) => r.data.data)

// Returns the whole body, so paginated lists keep their `meta`.
export const list = (resource, params) => adminApi.get(`/admin/${resource}`, { params }).then((r) => r.data)
export const getOne = (resource, id) => adminApi.get(`/admin/${resource}/${id}`).then((r) => r.data.data)
export const create = (resource, payload) => adminApi.post(`/admin/${resource}`, payload).then((r) => r.data.data)
export const update = (resource, id, payload) =>
  adminApi.put(`/admin/${resource}/${id}`, payload).then((r) => r.data.data)
export const remove = (resource, id) => adminApi.delete(`/admin/${resource}/${id}`).then((r) => r.data)

export const upload = (path, field, file) => {
  const body = new FormData()
  body.append(field, file)
  return adminApi.post(`/admin${path}`, body).then((r) => r.data.data)
}

export const updateProfile = (payload) => adminApi.put('/admin/profile', payload).then((r) => r.data.data)
export const updateSocialLink = (platform, payload) =>
  adminApi.put(`/admin/social-links/${platform}`, payload).then((r) => r.data.data)
export const getResume = () => adminApi.get('/admin/resume').then((r) => r.data.data)
export const markMessageRead = (id, isRead) =>
  adminApi.patch(`/admin/messages/${id}/read`, { is_read: isRead }).then((r) => r.data.data)