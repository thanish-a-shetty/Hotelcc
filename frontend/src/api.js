import axios from 'axios'
import { clearToken, getToken } from './auth'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export const api = axios.create({
  baseURL: API_URL,
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status
    if (status === 401) {
      clearToken()
      const redirectTo = encodeURIComponent(window.location.pathname + window.location.search)
      window.location.href = `/login?redirect=${redirectTo}`
    }
    return Promise.reject(err)
  },
)

