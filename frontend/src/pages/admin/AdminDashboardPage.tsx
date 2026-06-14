import { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { StatCard } from '../../components/ui/Card'
import { DashboardSkeleton } from '../../components/ui/Skeleton'
import { adminService } from '../../services/portalService'
import type { AdminDashboard } from '../../types'

export default function AdminDashboardPage() {
  const [data, setData] = useState<AdminDashboard | null>(null)
  useEffect(() => {
    adminService.dashboard().then(setData)
  }, [])

  if (!data) {
    return (
      <DashboardLayout role="admin">
        <DashboardSkeleton />
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-semibold">Admin Analytics</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Students" value={data.totals.students} />
        <StatCard label="Recruiters" value={data.totals.recruiters} />
        <StatCard label="Applications" value={data.totals.applications} />
        <StatCard label="Jobs" value={data.totals.jobs} />
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-4 font-medium">Applications per month</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.applications_per_month}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-4 font-medium">Job categories</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.job_categories}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#1d4ed8" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
