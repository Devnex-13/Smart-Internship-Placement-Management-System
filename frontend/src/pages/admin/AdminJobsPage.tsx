import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { adminService } from '../../services/portalService'
import type { Internship, Job } from '../../types'

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [internships, setInternships] = useState<Internship[]>([])

  const load = () =>
    Promise.all([adminService.jobs(), adminService.internships()]).then(([j, i]) => {
      setJobs(j)
      setInternships(i)
    })

  useEffect(() => {
    load()
  }, [])

  return (
    <DashboardLayout role="admin">
      <h1 className="text-2xl font-semibold">Manage jobs & internships</h1>
      <section className="mt-8">
        <h2 className="text-lg font-medium">Jobs</h2>
        <div className="mt-4 space-y-2">
          {jobs.map((job) => (
            <Card key={job.id} className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-medium">{job.title}</p>
                <p className="text-sm text-slate-500">
                  {job.location} · {job.is_active ? 'Active' : 'Hidden'}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={async () => {
                    await adminService.updateJob(job.id, { is_active: !job.is_active })
                    toast.success('Job updated')
                    load()
                  }}
                >
                  {job.is_active ? 'Hide' : 'Publish'}
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={async () => {
                    if (!confirm('Delete this job?')) return
                    await adminService.deleteJob(job.id)
                    toast.success('Job deleted')
                    load()
                  }}
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
      <section className="mt-10">
        <h2 className="text-lg font-medium">Internships</h2>
        <div className="mt-4 space-y-2">
          {internships.map((item) => (
            <Card key={item.id} className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-slate-500">{item.is_active ? 'Active' : 'Hidden'}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={async () => {
                    await adminService.updateInternship(item.id, { is_active: !item.is_active })
                    toast.success('Internship updated')
                    load()
                  }}
                >
                  {item.is_active ? 'Hide' : 'Publish'}
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={async () => {
                    if (!confirm('Delete this internship?')) return
                    await adminService.deleteInternship(item.id)
                    toast.success('Internship deleted')
                    load()
                  }}
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </DashboardLayout>
  )
}
