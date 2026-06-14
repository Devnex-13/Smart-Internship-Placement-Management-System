import { api } from './api'
import type { AuthTokens, User, UserRole } from '../types'

export interface RegisterPayload {
  email: string
  first_name: string
  last_name: string
  password: string
  password_confirm: string
  role: UserRole
}

export const authService = {
  async register(payload: RegisterPayload) {
    const { data } = await api.post<{ user: User; tokens: AuthTokens }>('/auth/register/', payload)
    return data
  },
  async login(email: string, password: string) {
    const { data } = await api.post<{ user: User; tokens: AuthTokens }>('/auth/login/', { email, password })
    return data
  },
  async me() {
    const { data } = await api.get<User>('/auth/me/')
    return data
  },
  async forgotPassword(email: string) {
    await api.post('/auth/forgot-password/', { email })
  },
  async resetPassword(token: string, new_password: string) {
    await api.post('/auth/reset-password/', { token, new_password })
  },
  async changePassword(old_password: string, new_password: string) {
    await api.post('/auth/change-password/', { old_password, new_password })
  },
}
