import { useState } from 'react'
import toast from 'react-hot-toast'
import { PublicLayout } from '../components/layout/DashboardLayout'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { authService } from '../services/authService'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await authService.forgotPassword(email)
    toast.success('If the email exists, a reset link was sent.')
  }
  return (
    <PublicLayout>
      <div className="mx-auto max-w-md px-4 py-12">
        <Card>
          <h1 className="text-xl font-semibold">Forgot password</h1>
          <form className="mt-4 space-y-3" onSubmit={onSubmit}>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
            <Button className="w-full">Send reset link</Button>
          </form>
        </Card>
      </div>
    </PublicLayout>
  )
}
