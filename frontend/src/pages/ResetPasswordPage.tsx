import { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { PublicLayout } from '../components/layout/DashboardLayout'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { authService } from '../services/authService'

export default function ResetPasswordPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const token = params.get('token') || ''
  const [password, setPassword] = useState('')
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await authService.resetPassword(token, password)
    toast.success('Password reset successful')
    navigate('/login')
  }
  return (
    <PublicLayout>
      <div className="mx-auto max-w-md px-4 py-12">
        <Card>
          <h1 className="text-xl font-semibold">Reset password</h1>
          <form className="mt-4 space-y-3" onSubmit={onSubmit}>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New password" required />
            <Button className="w-full">Update password</Button>
          </form>
        </Card>
      </div>
    </PublicLayout>
  )
}
