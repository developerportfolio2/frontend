import api from './api'

const unwrap = (res) => res.data.data

export const getProfile = (signal) => api.get('/profile', { signal }).then(unwrap)
export const getSocialLinks = (signal) => api.get('/social-links', { signal }).then(unwrap)
export const getSkills = (signal) => api.get('/skills', { signal }).then(unwrap)
export const getProjects = (params, signal) => api.get('/projects', { params, signal }).then(unwrap)
export const getProject = (slug, signal) => api.get(`/projects/${slug}`, { signal }).then(unwrap)
export const getEducations = (signal) => api.get('/educations', { signal }).then(unwrap)
export const getExperiences = (signal) => api.get('/experiences', { signal }).then(unwrap)
export const getCertificates = (signal) => api.get('/certificates', { signal }).then(unwrap)
export const resumeUrl = (type = 'download') =>
  `${import.meta.env.VITE_API_URL}/resume/${type}`
export const sendContact = (payload) => api.post('/contact', payload).then((res) => res.data)