import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api'

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
})

export function getApiErrorMessage(error: unknown, fallback = 'Request failed.'): string {
  if (!axios.isAxiosError(error)) return fallback
  const data = error.response?.data as { message?: string; errors?: Record<string, unknown> } | undefined
  if (data?.message && typeof data.message === 'string') return data.message
  if (data?.errors && typeof data.errors === 'object') {
    const parts: string[] = []
    for (const [field, val] of Object.entries(data.errors)) {
      if (Array.isArray(val)) {
        parts.push(`${field}: ${val.map(String).join(', ')}`)
      } else if (typeof val === 'string') {
        parts.push(`${field}: ${val}`)
      } else if (val && typeof val === 'object') {
        parts.push(`${field}: ${JSON.stringify(val)}`)
      }
    }
    if (parts.length) return parts.join(' · ')
  }
  if (error.response?.status === 401) return 'Session expired. Please log in again.'
  return fallback
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  if (config.data instanceof FormData) {
    const headers = config.headers
    if (headers && typeof headers.delete === 'function') {
      headers.delete('Content-Type')
    } else {
      delete (headers as Record<string, unknown>)['Content-Type']
    }
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true
      const refresh = localStorage.getItem('refresh_token')
      if (refresh) {
        try {
          const { data } = await axios.post(`${baseURL}/auth/token/refresh/`, { refresh })
          localStorage.setItem('access_token', data.access)
          original.headers.Authorization = `Bearer ${data.access}`
          return api(original)
        } catch {
          localStorage.removeItem('access_token')
          localStorage.removeItem('refresh_token')
          window.location.href = '/login'
        }
      }
    }
    return Promise.reject(error)
  },
)
