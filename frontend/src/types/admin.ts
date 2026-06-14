import type { User } from './index'

export interface AdminUser extends User {
  is_active: boolean
  is_staff: boolean
}

export interface AdminRecruiterRow {
  id: number
  company_name: string
  industry: string
  location: string
  is_verified: boolean
  created_at: string
  user: AdminUser
}

export interface AdminStudentRow {
  id: number
  headline: string
  location: string
  resume_score: number
  profile_completion: number
  user: User
}
