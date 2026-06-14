import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { DashboardLayout, PublicLayout } from '../components/layout/DashboardLayout'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input, Textarea } from '../components/ui/Input'
import { applicationService, jobService } from '../services/portalService'
import { useAuth } from '../contexts/AuthContext'
import type { Internship, Job } from '../types'

export default function JobsPage() {
  const { user } = useAuth()
  const [jobs, setJobs] = useState<Job[]>([])
  const [internships, setInternships] = useState<Internship[]>([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    const params = search ? { search } : undefined
    Promise.all([jobService.listJobs(params), jobService.listInternships(params)]).then(([j, i]) => {
      setJobs(j)
      setInternships(i)
    })
  }, [search])

  const apply = async (type: 'job' | 'internship', id: number) => {
    if (!user || user.role !== 'student') {
      toast.error('Login as a student to apply')
      return
    }
    if (type === 'job') await applicationService.applyJob(id, '')
    else await applicationService.applyInternship(id, '')
    toast.success('Application submitted')
  }

  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <h1 className="text-3xl font-bold">Jobs & Internships</h1>
        <Input className="mt-4 max-w-lg" placeholder="Search roles..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <section className="mt-8">
          <h2 className="text-xl font-semibold">Jobs</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {jobs.map((job) => (
              <Card key={job.id}>
                <p className="font-semibold">{job.title}</p>
                <p className="text-sm text-slate-500">{job.location} • {job.work_mode}</p>
                <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">{job.description}</p>
                <Button className="mt-4" size="sm" onClick={() => apply('job', job.id)}>Apply</Button>
              </Card>
            ))}
          </div>
        </section>
        <section className="mt-10">
          <h2 className="text-xl font-semibold">Internships</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {internships.map((item) => (
              <Card key={item.id}>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-slate-500">{item.location} • {item.duration_months} months</p>
                <Button className="mt-4" size="sm" onClick={() => apply('internship', item.id)}>Apply</Button>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </PublicLayout>
  )
}

export function RecruiterJobsPage() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [jobs, setJobs] = useState<Job[]>([])

  const load = () => jobService.recruiterJobs().then(setJobs)
  useEffect(() => {
    load()
  }, [])

  const createJob = async (e: React.FormEvent) => {
    e.preventDefault()
    await jobService.createJob({
      title,
      description,
      requirements: '',
      category: 'software',
      location: 'Remote',
      work_mode: 'remote',
      skill_names: [],
    })
    setTitle('')
    setDescription('')
    toast.success('Job posted')
    load()
  }

  return (
    <DashboardLayout role="recruiter">
      <h1 className="text-2xl font-semibold">Manage Postings</h1>
      <Card className="mt-6">
        <form className="grid gap-3" onSubmit={createJob}>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Job title" required />
          <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required />
          <Button type="submit">Post job</Button>
        </form>
      </Card>
      <div className="mt-6 space-y-3">
        {jobs.map((job) => (
          <Card key={job.id} className="flex items-center justify-between">
            <div>
              <p className="font-medium">{job.title}</p>
              <p className="text-sm text-slate-500">{job.location}</p>
            </div>
            <Button variant="danger" size="sm" onClick={() => jobService.deleteJob(job.id).then(load)}>
              Delete
            </Button>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  )
}
