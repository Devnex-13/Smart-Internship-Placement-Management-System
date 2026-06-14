import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { ApplicantProfileModal } from '../../components/profile/ApplicantProfileModal'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { adminService } from '../../services/portalService'
import type { StudentProfile } from '../../types'
import type { AdminStudentRow } from '../../types/admin'

export default function AdminStudentsPage() {
  const [rows, setRows] = useState<AdminStudentRow[]>([])
  const [viewId, setViewId] = useState<number | null>(null)
  const [viewProfile, setViewProfile] = useState<StudentProfile | undefined>()

  const load = () => adminService.students().then(setRows)
  useEffect(() => {
    load()
  }, [])

  const openProfile = async (id: number) => {
    const profile = await adminService.studentDetail(id)
    setViewId(id)
    setViewProfile(profile)
  }

  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-semibold">Manage students</h1>
      <div className="mt-6 space-y-3">
        {rows.map((s) => (
          <Card key={s.id} className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-medium">
                {s.user.first_name} {s.user.last_name}
              </p>
              <p className="text-sm text-slate-500">{s.user.email}</p>
              <p className="text-xs text-slate-400">
                Completion {s.profile_completion}% · Resume score {s.resume_score}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="secondary" onClick={() => openProfile(s.id)}>
                View profile
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={async () => {
                  await adminService.updateStudent(s.id, { is_active: false })
                  toast.success('Student deactivated')
                  load()
                }}
              >
                Deactivate
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={async () => {
                  if (!confirm(`Remove student ${s.user.email}?`)) return
                  await adminService.deleteStudent(s.id)
                  toast.success('Student removed')
                  load()
                }}
              >
                Remove
              </Button>
            </div>
          </Card>
        ))}
      </div>
      {viewId && viewProfile ? (
        <ApplicantProfileModal
          studentId={viewId}
          initialProfile={viewProfile}
          onClose={() => {
            setViewId(null)
            setViewProfile(undefined)
          }}
        />
      ) : null}
    </DashboardLayout>
  )
}
