import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { adminService } from '../../services/portalService'
import type { Application, ApplicationStatus } from '../../types'

const statuses: ApplicationStatus[] = ['applied', 'under_review', 'shortlisted', 'selected', 'rejected']

export default function AdminApplicationsPage() {
  const [apps, setApps] = useState<Application[]>([])

  const load = () => adminService.applications().then(setApps)
  useEffect(() => {
    load()
  }, [])

  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-semibold">Manage applications</h1>
      <div className="mt-6 space-y-3">
        {apps.map((app) => (
          <Card key={app.id}>
            <p className="font-medium">{app.job?.title || app.internship?.title}</p>
            <p className="text-sm text-slate-500">
              {app.student?.user.first_name} {app.student?.user.last_name} · {app.student?.user.email}
            </p>
            <select
              className="mt-3 rounded-lg border border-slate-200 px-2 py-1 text-sm dark:border-slate-700 dark:bg-slate-900"
              value={app.status}
              onChange={async (e) => {
                await adminService.updateApplication(app.id, { status: e.target.value })
                toast.success('Status updated')
                load()
              }}
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s.replace('_', ' ')}
                </option>
              ))}
            </select>
            <Button
              className="mt-3"
              size="sm"
              variant="danger"
              onClick={async () => {
                if (!confirm('Delete this application?')) return
                await adminService.deleteApplication(app.id)
                toast.success('Application removed')
                load()
              }}
            >
              Remove application
            </Button>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  )
}
