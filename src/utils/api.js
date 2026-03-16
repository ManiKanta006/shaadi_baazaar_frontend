import axios from 'axios'

const TOKEN_KEY = 'sb_token'  // shaadi baazaar token — consistent everywhere
const USER_KEY  = 'sb_user'

export { TOKEN_KEY, USER_KEY }

const rawApiUrl = (import.meta.env.VITE_API_URL || '').trim()
const normalisedApiUrl = rawApiUrl.replace(/\/+$/, '')
const API_BASE_URL = normalisedApiUrl
  ? (/\/api$/i.test(normalisedApiUrl) ? normalisedApiUrl : `${normalisedApiUrl}/api`)
  : 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const message = err.response?.data?.error || err.message || 'Something went wrong'
    return Promise.reject(new Error(message))
  }
)

export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login:  (data) => api.post('/auth/login', data),
  me:     ()     => api.get('/auth/me'),
  update: (data) => api.patch('/auth/me', data),
}

export const vendorAPI = {
  list:       (params) => api.get('/vendors', { params }),
  get:        (id)     => api.get(`/vendors/${id}`),
  categories: ()       => api.get('/vendors/categories'),
}

export const inquiryAPI = {
  send: (data) => api.post('/inquiries', data),
  mine: ()     => api.get('/inquiries/mine'),
}

export const dashboardAPI = {
  stats:         ()         => api.get('/dashboard/stats'),
  favorites:     ()         => api.get('/dashboard/favorites'),
  addFavorite:   (vendorId) => api.post(`/dashboard/favorites/${vendorId}`),
  removeFavorite:(vendorId) => api.delete(`/dashboard/favorites/${vendorId}`),
}

export default api
