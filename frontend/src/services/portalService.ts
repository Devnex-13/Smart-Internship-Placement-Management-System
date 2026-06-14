import { api } from './api'
import type {
  AdminDashboard,
  Application,
  Internship,
  Job,
  StudentDashboardStats,
  StudentProfile,
} from '../types'
import type { AdminRecruiterRow, AdminStudentRow, AdminUser } from '../types/admin'

const paginated = <T>(data: { results?: T[] } | T[]): T[] =>
  Array.isArray(data) ? data : (data.results ?? [])

function formDataHasFile(form: FormData): boolean {
  return Array.from(form.entries()).some(([, value]) => value instanceof File)
}

function formDataToJsonBody(form: FormData): Record<string, string> {
  const body: Record<string, string> = {}
  form.forEach((value, key) => {
    if (typeof value === 'string') body[key] = value
  })
  return body
}

export const studentService = {
  dashboard: () => api.get<StudentDashboardStats>('/students/dashboard/').then((r) => r.data),
  profile: () => api.get<StudentProfile>('/students/profile/').then((r) => r.data),
  updateProfile: (form: FormData) => {
    if (formDataHasFile(form)) {
      return api.patch<StudentProfile>('/students/profile/', form).then((r) => r.data)
    }
    return api.patch<StudentProfile>('/students/profile/', formDataToJsonBody(form)).then((r) => r.data)
  },
  recommendations: () => api.get('/students/recommendations/').then((r) => r.data),
  resumeScore: () => api.get<{ resume_score: number }>('/students/resume-score/').then((r) => r.data),
  addSkill: (skill_name: string, proficiency = 'intermediate') =>
    api.post('/students/skills/', { skill_name, proficiency }).then((r) => r.data),
  deleteSkill: (id: number) => api.delete(`/students/skills/${id}/`),
  createEducation: (payload: Record<string, unknown>) => api.post('/students/education/', payload).then((r) => r.data),
  deleteEducation: (id: number) => api.delete(`/students/education/${id}/`),
  createExperience: (payload: Record<string, unknown>) => api.post('/students/experience/', payload).then((r) => r.data),
  deleteExperience: (id: number) => api.delete(`/students/experience/${id}/`),
  createCertification: (payload: Record<string, unknown>) =>
    api.post('/students/certifications/', payload).then((r) => r.data),
  deleteCertification: (id: number) => api.delete(`/students/certifications/${id}/`),
  createProject: (payload: Record<string, unknown>) => api.post('/students/projects/', payload).then((r) => r.data),
  deleteProject: (id: number) => api.delete(`/students/projects/${id}/`),
}

export const jobService = {
  listJobs: (params?: Record<string, string>) =>
    api.get<{ results: Job[] }>('/jobs/', { params }).then((r) => paginated(r.data)),
  listInternships: (params?: Record<string, string>) =>
    api.get<{ results: Internship[] }>('/internships/', { params }).then((r) => paginated(r.data)),
  recruiterJobs: () => api.get<{ results: Job[] }>('/recruiter/jobs/').then((r) => paginated(r.data)),
  createJob: (payload: Record<string, unknown>) => api.post('/recruiter/jobs/', payload).then((r) => r.data),
  updateJob: (id: number, payload: Record<string, unknown>) =>
    api.patch(`/recruiter/jobs/${id}/`, payload).then((r) => r.data),
  deleteJob: (id: number) => api.delete(`/recruiter/jobs/${id}/`),
  createInternship: (payload: Record<string, unknown>) =>
    api.post('/recruiter/internships/', payload).then((r) => r.data),
}

export const applicationService = {
  mine: () => api.get<{ results: Application[] }>('/applications/').then((r) => paginated(r.data)),
  applyJob: (job_id: number, cover_letter: string) =>
    api.post('/applications/', { job_id, cover_letter }).then((r) => r.data),
  applyInternship: (internship_id: number, cover_letter: string) =>
    api.post('/applications/', { internship_id, cover_letter }).then((r) => r.data),
  recruiterList: (params?: Record<string, string>) =>
    api.get<{ results: Application[] }>('/applications/recruiter/', { params }).then((r) => paginated(r.data)),
  applicantProfile: (studentId: number) =>
    api.get<StudentProfile>(`/applications/recruiter/students/${studentId}/profile/`).then((r) => r.data),
  updateStatus: (id: number, status: string, recruiter_notes?: string) =>
    api.patch(`/applications/recruiter/${id}/status/`, { status, recruiter_notes }).then((r) => r.data),
}

export const adminService = {
  dashboard: () => api.get<AdminDashboard>('/admin/dashboard/').then((r) => r.data),
  updateAccount: (payload: { email?: string; old_password?: string; new_password?: string }) =>
    api.patch('/admin/account/', payload).then((r) => r.data),
  users: (params?: { role?: string; is_active?: string }) =>
    api.get<AdminUser[]>('/admin/users/', { params }).then((r) => r.data),
  updateUser: (id: number, payload: Record<string, unknown>) =>
    api.patch<AdminUser>(`/admin/users/${id}/`, payload).then((r) => r.data),
  deleteUser: (id: number) => api.delete(`/admin/users/${id}/`),
  recruiters: (params?: { is_verified?: string }) =>
    api.get<AdminRecruiterRow[]>('/admin/recruiters/', { params }).then((r) => r.data),
  updateRecruiter: (id: number, payload: { is_verified?: boolean; user_is_active?: boolean }) =>
    api.patch<AdminRecruiterRow>(`/admin/recruiters/${id}/`, payload).then((r) => r.data),
  deleteRecruiter: (id: number) => api.delete(`/admin/recruiters/${id}/`),
  students: (params?: { is_active?: string }) =>
    api.get<AdminStudentRow[]>('/admin/students/', { params }).then((r) => r.data),
  studentDetail: (id: number) => api.get<StudentProfile>(`/admin/students/${id}/`).then((r) => r.data),
  updateStudent: (id: number, payload: { is_active: boolean }) =>
    api.patch(`/admin/students/${id}/`, payload).then((r) => r.data),
  deleteStudent: (id: number) => api.delete(`/admin/students/${id}/`),
  jobs: (params?: Record<string, string>) =>
    api.get<{ results: Job[] }>('/admin/jobs/', { params }).then((r) => paginated(r.data)),
  updateJob: (id: number, payload: Record<string, unknown>) =>
    api.patch(`/admin/jobs/${id}/`, payload).then((r) => r.data),
  deleteJob: (id: number) => api.delete(`/admin/jobs/${id}/`),
  internships: (params?: Record<string, string>) =>
    api.get<{ results: Internship[] }>('/admin/internships/', { params }).then((r) => paginated(r.data)),
  updateInternship: (id: number, payload: Record<string, unknown>) =>
    api.patch(`/admin/internships/${id}/`, payload).then((r) => r.data),
  deleteInternship: (id: number) => api.delete(`/admin/internships/${id}/`),
  applications: (params?: Record<string, string>) =>
    api.get<{ results: Application[] }>('/applications/admin/', { params }).then((r) => paginated(r.data)),
  updateApplication: (id: number, payload: { status: string; recruiter_notes?: string }) =>
    api.patch(`/applications/admin/${id}/`, payload).then((r) => r.data),
  deleteApplication: (id: number) => api.delete(`/applications/admin/${id}/`),
}

export const recruiterService = {
  profile: () => api.get('/recruiters/profile/').then((r) => r.data),
  dashboard: () => api.get('/recruiters/dashboard/').then((r) => r.data),
  updateProfile: (form: FormData) =>
    api.patch('/recruiters/profile/', form).then((r) => r.data),
}
