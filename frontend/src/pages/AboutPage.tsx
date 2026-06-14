import { PublicLayout } from '../components/layout/DashboardLayout'
import { Card } from '../components/ui/Card'

export default function AboutPage() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold">About SIPMS</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">
          Smart Internship & Placement Management System (SIPMS) connects students, recruiters, and
          institutions through a unified hiring platform with AI-assisted profile intelligence.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ['Students', 'Build rich profiles, apply, and track applications end-to-end.'],
            ['Recruiters', 'Publish roles, evaluate applicants, and manage hiring pipelines.'],
            ['Admins', 'Monitor ecosystem health with analytics and governance tools.'],
          ].map(([title, body]) => (
            <Card key={title}>
              <h2 className="font-semibold">{title}</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{body}</p>
            </Card>
          ))}
        </div>
      </div>
    </PublicLayout>
  )
}
