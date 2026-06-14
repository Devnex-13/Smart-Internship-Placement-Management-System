import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { ApplicantProfileModal } from '../components/profile/ApplicantProfileModal'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { applicationService } from '../services/portalService'
import type { Application, StudentProfile } from '../types'

export default function StudentApplicationsPage() {
  const [apps, setApps] = useState<Application[]>([])

  useEffect(() => {
    applicationService.mine().then(setApps)
  }, [])

  return (
    <DashboardLayout role="student">
      <h1 className="text-2xl font-semibold">My Applications</h1>
      <div className="mt-6 space-y-3">
        {apps.map((app) => (
          <Card key={app.id}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-medium">{app.job?.title || app.internship?.title}</p>
                <p className="text-sm text-slate-500">Applied {new Date(app.applied_at).toLocaleDateString()}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium capitalize dark:bg-slate-800">
                {app.status.replace('_', ' ')}
              </span>
            </div>
          </Card>
        ))}
        {!apps.length ? <p className="text-sm text-slate-500">No applications yet.</p> : null}
      </div>
    </DashboardLayout>
  )
}

export function RecruiterApplicationsPage() {
  const [apps, setApps] = useState<Application[]>([])
  const [search, setSearch] = useState('')
  const [viewStudentId, setViewStudentId] = useState<number | null>(null)
  const [viewProfile, setViewProfile] = useState<StudentProfile | undefined>()

  const load = () => applicationService.recruiterList(search ? { search } : undefined).then(setApps)
  useEffect(() => {
    load()
  }, [])

  const updateStatus = async (id: number, status: string) => {
    await applicationService.updateStatus(id, status)
    toast.success('Status updated')
    load()
  }

  const openProfile = (app: Application) => {
    if (!app.student) return
    setViewStudentId(app.student.id)
    setViewProfile(app.student)
  }

  return (
    <DashboardLayout role="recruiter">
      <h1 className="text-2xl font-semibold">Applicants</h1>
      <p className="mt-1 text-sm text-slate-500">Review applications and open full candidate profiles.</p>
      <input
        className="mt-4 w-full max-w-md rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        placeholder="Search applicants"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && load()}
      />
      <div className="mt-6 space-y-3">
        {apps.map((app) => {
          const student = app.student
          const name = student
            ? `${student.user.first_name} ${student.user.last_name}`.trim()
            : 'Applicant'
          return (
            <Card key={app.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex gap-3">
                  {student?.profile_photo ? (
                    <img
                      src={student.profile_photo}
                      alt=""
                      className="h-12 w-12 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-sm font-medium dark:bg-slate-800">
                      {student?.user.first_name?.[0]}
                      {student?.user.last_name?.[0]}
                    </div>
                  )}
                  <div>
                    <p className="font-medium">{name}</p>
                    <p className="text-sm text-slate-500">{student?.user.email}</p>
                    <p className="text-sm text-slate-500">
                      Applied for: {app.job?.title || app.internship?.title}
                    </p>
                    <p className="text-xs capitalize text-slate-400">Status: {app.status.replace('_', ' ')}</p>
                  </div>
                </div>
                {student ? (
                  <Button variant="secondary" size="sm" onClick={() => openProfile(app)}>
                    View profile
                  </Button>
                ) : null}
              </div>
              {app.cover_letter ? (
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">{app.cover_letter}</p>
              ) : null}
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  className="rounded-lg bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800"
                  onClick={() => updateStatus(app.id, 'under_review')}
                >
                  Review
                </button>
                <button
                  type="button"
                  className="rounded-lg bg-emerald-100 px-2 py-1 text-xs text-emerald-800"
                  onClick={() => updateStatus(app.id, 'shortlisted')}
                >
                  Shortlist
                </button>
                <button
                  type="button"
                  className="rounded-lg bg-brand-100 px-2 py-1 text-xs text-brand-800"
                  onClick={() => updateStatus(app.id, 'selected')}
                >
                  Hire
                </button>
                <button
                  type="button"
                  className="rounded-lg bg-rose-100 px-2 py-1 text-xs text-rose-800"
                  onClick={() => updateStatus(app.id, 'rejected')}
                >
                  Reject
                </button>
              </div>
            </Card>
          )
        })}
      </div>

      {viewStudentId ? (
        <ApplicantProfileModal
          studentId={viewStudentId}
          initialProfile={viewProfile}
          onClose={() => {
            setViewStudentId(null)
            setViewProfile(undefined)
          }}
        />
      ) : null}
    </DashboardLayout>
  )
}
