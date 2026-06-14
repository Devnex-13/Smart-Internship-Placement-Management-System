import { useEffect, useState } from 'react'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { Card, StatCard } from '../components/ui/Card'
import { recruiterService } from '../services/portalService'

export default function RecruiterDashboardPage() {
  const [stats, setStats] = useState<{ active_jobs: number; active_internships: number; total_applicants: number } | null>(null)
  useEffect(() => {
    recruiterService.dashboard().then(setStats)
  }, [])
  return (
    <DashboardLayout role="recruiter">
      <h1 className="text-2xl font-semibold">Recruiter Dashboard</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <StatCard label="Active jobs" value={stats?.active_jobs ?? '—'} />
        <StatCard label="Active internships" value={stats?.active_internships ?? '—'} />
        <StatCard label="Total applicants" value={stats?.total_applicants ?? '—'} />
      </div>
    </DashboardLayout>
  )
}

export function RecruiterProfilePage() {
  const [company, setCompany] = useState('')
  useEffect(() => {
    recruiterService.profile().then((p: { company_name?: string }) => setCompany(p.company_name || ''))
  }, [])
  return (
    <DashboardLayout role="recruiter">
      <h1 className="text-2xl font-semibold">Company Profile</h1>
      <Card className="mt-6">
        <input
          className="w-full rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </Card>
    </DashboardLayout>
  )
}
