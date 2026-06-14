import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { adminService } from '../../services/portalService'
import type { AdminRecruiterRow } from '../../types/admin'

export default function AdminRecruitersPage() {
  const [rows, setRows] = useState<AdminRecruiterRow[]>([])

  const load = () => adminService.recruiters().then(setRows)
  useEffect(() => {
    load()
  }, [])

  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-semibold">Manage recruiters</h1>
      <p className="mt-1 text-sm text-slate-500">Verify companies, deactivate accounts, or remove recruiters.</p>
      <div className="mt-6 space-y-3">
        {rows.map((r) => (
          <Card key={r.id} className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-medium">{r.company_name}</p>
              <p className="text-sm text-slate-500">
                {r.user.first_name} {r.user.last_name} · {r.user.email}
              </p>
              <p className="text-xs text-slate-400">
                {r.is_verified ? 'Verified' : 'Not verified'} · {r.user.is_active ? 'Active' : 'Inactive'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={async () => {
                  await adminService.updateRecruiter(r.id, { is_verified: !r.is_verified })
                  toast.success(r.is_verified ? 'Verification revoked' : 'Recruiter verified')
                  load()
                }}
              >
                {r.is_verified ? 'Revoke verify' : 'Verify'}
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={async () => {
                  await adminService.updateRecruiter(r.id, { user_is_active: !r.user.is_active })
                  toast.success('Account status updated')
                  load()
                }}
              >
                {r.user.is_active ? 'Deactivate' : 'Activate'}
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={async () => {
                  if (!confirm(`Remove recruiter ${r.company_name}?`)) return
                  await adminService.deleteRecruiter(r.id)
                  toast.success('Recruiter removed')
                  load()
                }}
              >
                Remove
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  )
}
