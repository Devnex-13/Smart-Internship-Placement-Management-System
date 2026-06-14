import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { adminService } from '../../services/portalService'
import type { AdminUser } from '../../types/admin'

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [roleFilter, setRoleFilter] = useState('')

  const load = () =>
    adminService.users(roleFilter ? { role: roleFilter } : undefined).then(setUsers)

  useEffect(() => {
    load()
  }, [roleFilter])

  const toggleActive = async (u: AdminUser) => {
    await adminService.updateUser(u.id, { is_active: !u.is_active })
    toast.success(u.is_active ? 'User deactivated' : 'User activated')
    load()
  }

  const remove = async (u: AdminUser) => {
    if (!confirm(`Permanently remove ${u.email}?`)) return
    await adminService.deleteUser(u.id)
    toast.success('User removed')
    load()
  }

  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-semibold">Manage users</h1>
      <select
        className="mt-4 rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        value={roleFilter}
        onChange={(e) => setRoleFilter(e.target.value)}
      >
        <option value="">All roles</option>
        <option value="student">Students</option>
        <option value="recruiter">Recruiters</option>
        <option value="admin">Admins</option>
      </select>
      <div className="mt-6 space-y-2">
        {users.map((u) => (
          <Card key={u.id} className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-medium">
                {u.first_name} {u.last_name}
              </p>
              <p className="text-sm text-slate-500">{u.email}</p>
              <p className="text-xs capitalize text-slate-400">
                {u.role} · {u.is_active ? 'Active' : 'Inactive'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="secondary" onClick={() => toggleActive(u)}>
                {u.is_active ? 'Deactivate' : 'Activate'}
              </Button>
              <Button size="sm" variant="danger" onClick={() => remove(u)}>
                Remove
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  )
}
