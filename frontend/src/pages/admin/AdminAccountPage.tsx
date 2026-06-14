import { useState } from 'react'
import toast from 'react-hot-toast'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { useAuth } from '../../contexts/AuthContext'
import { adminService } from '../../services/portalService'

export default function AdminAccountPage() {
  const { user, refreshUser } = useAuth()
  const [email, setEmail] = useState(user?.email ?? '')
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await adminService.updateAccount({
      email: email !== user?.email ? email : undefined,
      old_password: newPassword ? oldPassword : undefined,
      new_password: newPassword || undefined,
    })
    toast.success('Admin account updated')
    setOldPassword('')
    setNewPassword('')
    await refreshUser()
  }

  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-semibold">Admin account</h1>
      <p className="mt-1 text-sm text-slate-500">Change your superuser / admin login email and password.</p>
      <Card className="mt-6 max-w-lg">
        <form className="grid gap-4" onSubmit={onSubmit}>
          <div>
            <label className="text-sm font-medium">Email</label>
            <Input className="mt-1" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="text-sm font-medium">Current password</label>
            <Input
              className="mt-1"
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              placeholder="Required to set new password"
            />
          </div>
          <div>
            <label className="text-sm font-medium">New password</label>
            <Input
              className="mt-1"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Leave blank to keep current"
            />
          </div>
          <Button type="submit">Save changes</Button>
        </form>
      </Card>
      <Card className="mt-4 max-w-lg text-sm text-slate-600 dark:text-slate-400">
        <p className="font-medium text-slate-800 dark:text-slate-200">CLI: change superuser (server)</p>
        <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-100 p-3 text-xs dark:bg-slate-800">
{`cd backend
..\\.venv\\Scripts\\python manage.py change_superuser \\
  --email admin@old.com \\
  --new-email admin@new.com \\
  --password "YourNewSecurePass123!"`}
        </pre>
      </Card>
    </DashboardLayout>
  )
}
