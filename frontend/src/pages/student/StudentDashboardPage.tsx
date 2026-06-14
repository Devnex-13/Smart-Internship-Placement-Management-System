import { useEffect, useState } from 'react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { StatCard } from '../../components/ui/Card'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { DashboardSkeleton } from '../../components/ui/Skeleton'
import { studentService } from '../../services/portalService'
import type { StudentDashboardStats } from '../../types'

export default function StudentDashboardPage() {
  const [stats, setStats] = useState<StudentDashboardStats | null>(null)
  const [recs, setRecs] = useState<{ title: string; match_percent: number; type: string }[]>([])

  useEffect(() => {
    Promise.all([studentService.dashboard(), studentService.recommendations()]).then(([dashboard, recommendations]) => {
      setStats(dashboard)
      setRecs(recommendations)
    })
  }, [])

  if (!stats) {
    return (
      <DashboardLayout role="student">
        <DashboardSkeleton />
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout role="student">
      <h1 className="text-2xl font-semibold">Student Dashboard</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Applications" value={stats.applications_count} />
        <StatCard label="Selected" value={stats.selected_count} />
        <StatCard label="Rejected" value={stats.rejected_count} />
        <StatCard label="Resume Score" value={`${stats.resume_score}%`} />
      </div>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <p className="font-medium">Profile completion</p>
          <span className="text-sm text-slate-500">{stats.profile_completion}%</span>
        </div>
        <div className="mt-3">
          <ProgressBar value={stats.profile_completion} />
        </div>
      </div>
      <div className="mt-6">
        <h2 className="text-lg font-semibold">Recommended for you</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {recs.map((item) => (
            <div key={`${item.type}-${item.title}`} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-slate-500 capitalize">
                {item.type} • {item.match_percent}% match
              </p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
