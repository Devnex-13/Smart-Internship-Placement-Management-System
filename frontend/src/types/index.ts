export type UserRole = 'student' | 'recruiter' | 'admin'

export interface User {
  id: number
  email: string
  first_name: string
  last_name: string
  role: UserRole
  date_joined: string
}

export interface AuthTokens {
  access: string
  refresh: string
}

export interface StudentDashboardStats {
  applications_count: number
  selected_count: number
  rejected_count: number
  profile_completion: number
  resume_score: number
}

export interface Job {
  id: number
  title: string
  description: string
  requirements: string
  category: string
  location: string
  work_mode: string
  salary_min?: number
  salary_max?: number
  is_active: boolean
  posted_at: string
  recruiter?: {
    company_name: string
    location: string
  }
}

export interface Internship extends Omit<Job, 'salary_min' | 'salary_max'> {
  duration_months: number
  stipend?: number
}

export type ApplicationStatus =
  | 'applied'
  | 'under_review'
  | 'shortlisted'
  | 'selected'
  | 'rejected'

export interface StudentSkill {
  id: number
  skill: { id: number; name: string }
  proficiency: string
}

export interface StudentProject {
  id: number
  title: string
  description: string
  technologies: string
  project_url: string
  start_date: string | null
  end_date: string | null
}

export interface StudentCertification {
  id: number
  name: string
  issuer: string
  issue_date: string | null
  credential_url: string
}

export interface StudentEducation {
  id: number
  institution: string
  degree: string
  field_of_study: string
  start_year: number | null
  end_year: number | null
  grade: string
}

export interface StudentExperience {
  id: number
  company: string
  role: string
  description: string
  start_date: string | null
  end_date: string | null
  is_current: boolean
}

export interface StudentProfile {
  id: number
  user: User
  phone: string
  headline: string
  bio: string
  location: string
  resume: string | null
  profile_photo: string | null
  linkedin_url: string
  github_url: string
  resume_score: number
  profile_completion: number
  skills: StudentSkill[]
  projects: StudentProject[]
  certifications: StudentCertification[]
  education: StudentEducation[]
  experiences: StudentExperience[]
}

export interface Application {
  id: number
  status: ApplicationStatus
  cover_letter: string
  applied_at: string
  job?: Job | null
  internship?: Internship | null
  student?: StudentProfile
}

export interface AdminDashboard {
  totals: {
    students: number
    recruiters: number
    applications: number
    jobs: number
  }
  applications_per_month: { month: string | null; count: number }[]
  job_categories: { category: string; count: number }[]
  placement_statistics: { status: string; count: number }[]
  user_growth: { month: string | null; count: number }[]
}
