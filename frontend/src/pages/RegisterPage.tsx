import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { PublicLayout } from '../components/layout/DashboardLayout'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { authService } from '../services/authService'
import { getApiErrorMessage } from '../services/api'
import { useAuth } from '../contexts/AuthContext'
import type { UserRole } from '../types'

export default function RegisterPage() {
  const { setSession } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    email: '',
    first_name: '',
    last_name: '',
    password: '',
    password_confirm: '',
    role: 'student' as UserRole,
  })
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const data = await authService.register(form)
      setSession(data.user, data.tokens.access, data.tokens.refresh)
      toast.success('Account created')
      navigate(`/${data.user.role}/dashboard`)
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Registration failed. Please check your details.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <PublicLayout>
      <div className="mx-auto flex min-h-[70vh] max-w-lg items-center px-4 py-10">
        <Card className="w-full">
          <h1 className="text-2xl font-semibold">Create your account</h1>
          <form className="mt-6 grid gap-4" onSubmit={onSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                placeholder="First name"
                value={form.first_name}
                onChange={(e) => setForm({ ...form, first_name: e.target.value })}
                required
              />
              <Input
                placeholder="Last name"
                value={form.last_name}
                onChange={(e) => setForm({ ...form, last_name: e.target.value })}
                required
              />
            </div>
            <Input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}
            >
              <option value="student">Student</option>
              <option value="recruiter">Recruiter</option>
            </select>
            <Input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            <Input
              type="password"
              placeholder="Confirm password"
              value={form.password_confirm}
              onChange={(e) => setForm({ ...form, password_confirm: e.target.value })}
              required
            />
            <Button disabled={loading}>{loading ? 'Creating...' : 'Register'}</Button>
          </form>
          <p className="mt-4 text-sm text-slate-500">
            Already registered?{' '}
            <Link to="/login" className="text-brand-600 hover:underline">
              Login
            </Link>
          </p>
        </Card>
      </div>
    </PublicLayout>
  )
}
