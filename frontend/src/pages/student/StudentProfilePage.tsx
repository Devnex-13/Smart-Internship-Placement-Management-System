import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { StudentProfileView } from '../../components/profile/StudentProfileView'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input, Textarea } from '../../components/ui/Input'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { studentService } from '../../services/portalService'
import { getApiErrorMessage } from '../../services/api'
import type { StudentProfile } from '../../types'

function ListItem({ title, subtitle, onDelete }: { title: string; subtitle?: string; onDelete: () => void }) {
  return (
    <li className="flex items-start justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm dark:bg-slate-800/50">
      <div>
        <p className="font-medium">{title}</p>
        {subtitle ? <p className="text-slate-500">{subtitle}</p> : null}
      </div>
      <button type="button" className="text-xs text-rose-600 hover:underline" onClick={onDelete}>
        Remove
      </button>
    </li>
  )
}

export default function StudentProfilePage() {
  const [profile, setProfile] = useState<StudentProfile | null>(null)
  const [skillName, setSkillName] = useState('')
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)

  const load = () => studentService.profile().then(setProfile)
  useEffect(() => {
    load()
  }, [])

  const [saving, setSaving] = useState(false)

  const buildProfileFormData = (form: HTMLFormElement) => {
    const fd = new FormData()
    for (const [key, value] of new FormData(form).entries()) {
      if (value instanceof File) {
        if (value.size > 0) fd.append(key, value)
      } else if (typeof value === 'string') {
        fd.append(key, value)
      }
    }
    return fd
  }

  const onSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)
    try {
      const fd = buildProfileFormData(e.currentTarget)
      const updated = await studentService.updateProfile(fd)
      setProfile(updated)
      setPhotoPreview(null)
      toast.success('Profile updated')
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Could not save profile. Check your login and try again.'))
    } finally {
      setSaving(false)
    }
  }

  if (!profile) return <DashboardLayout role="student">Loading...</DashboardLayout>

  return (
    <DashboardLayout role="student">
      <h1 className="text-2xl font-semibold">Profile</h1>
      <p className="mt-1 text-sm text-slate-500">Build a complete profile to improve placement matches and resume score.</p>

      <Card className="mt-6">
        <StudentProfileView profile={profile} />
      </Card>

      <Card className="mt-6">
        <h2 className="font-medium">Edit profile & uploads</h2>
        <div className="mt-4">
          <ProgressBar value={profile.profile_completion} />
        </div>
        <form className="mt-6 grid gap-4" onSubmit={onSave}>
          <div className="flex flex-wrap items-center gap-4">
            <div className="h-20 w-20 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-700">
              {photoPreview || profile.profile_photo ? (
                <img
                  src={photoPreview || profile.profile_photo || ''}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-slate-400">No photo</div>
              )}
            </div>
            <div>
              <label className="text-sm font-medium">Profile photo</label>
              <Input
                name="profile_photo"
                type="file"
                accept="image/*"
                className="mt-1"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) setPhotoPreview(URL.createObjectURL(file))
                }}
              />
            </div>
          </div>
          <Input name="headline" defaultValue={profile.headline || ''} placeholder="Professional headline" />
          <Input name="phone" defaultValue={profile.phone || ''} placeholder="Phone" />
          <Input name="location" defaultValue={profile.location || ''} placeholder="Location" />
          <Textarea name="bio" defaultValue={profile.bio || ''} placeholder="Bio / summary" rows={4} />
          <Input name="linkedin_url" defaultValue={profile.linkedin_url || ''} placeholder="LinkedIn URL (https://... or linkedin.com/in/you)" />
          <Input name="github_url" defaultValue={profile.github_url || ''} placeholder="GitHub URL (https://... or github.com/you)" />
          <div>
            <label className="text-sm font-medium">Resume (PDF)</label>
            <Input name="resume" type="file" accept="application/pdf" className="mt-1" />
            {profile.resume ? (
              <a href={profile.resume} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs text-brand-600">
                Current resume on file
              </a>
            ) : null}
          </div>
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save profile'}
          </Button>
        </form>
      </Card>

      <Card className="mt-4">
        <h2 className="font-medium">Skills</h2>
        <ul className="mt-3 space-y-2">
          {profile.skills.map((s) => (
            <ListItem
              key={s.id}
              title={s.skill.name}
              subtitle={s.proficiency}
              onDelete={async () => {
                await studentService.deleteSkill(s.id)
                load()
                toast.success('Skill removed')
              }}
            />
          ))}
        </ul>
        <div className="mt-3 flex gap-2">
          <Input value={skillName} onChange={(e) => setSkillName(e.target.value)} placeholder="e.g. Python" />
          <Button
            type="button"
            onClick={async () => {
              if (!skillName.trim()) return
              await studentService.addSkill(skillName.trim())
              setSkillName('')
              load()
              toast.success('Skill added')
            }}
          >
            Add
          </Button>
        </div>
      </Card>

      <Card className="mt-4">
        <h2 className="font-medium">Education</h2>
        <ul className="mt-3 space-y-2">
          {profile.education.map((edu) => (
            <ListItem
              key={edu.id}
              title={`${edu.degree} — ${edu.institution}`}
              subtitle={edu.field_of_study}
              onDelete={async () => {
                await studentService.deleteEducation(edu.id)
                load()
              }}
            />
          ))}
        </ul>
        <form
          className="mt-4 grid gap-2 sm:grid-cols-2"
          onSubmit={async (e) => {
            e.preventDefault()
            const fd = new FormData(e.currentTarget)
            await studentService.createEducation({
              institution: fd.get('institution'),
              degree: fd.get('degree'),
              field_of_study: fd.get('field_of_study'),
              start_year: fd.get('start_year') ? Number(fd.get('start_year')) : null,
              end_year: fd.get('end_year') ? Number(fd.get('end_year')) : null,
              grade: fd.get('grade'),
            })
            e.currentTarget.reset()
            load()
            toast.success('Education added')
          }}
        >
          <Input name="institution" placeholder="Institution" required />
          <Input name="degree" placeholder="Degree" required />
          <Input name="field_of_study" placeholder="Field of study" />
          <Input name="grade" placeholder="Grade / CGPA" />
          <Input name="start_year" type="number" placeholder="Start year" />
          <Input name="end_year" type="number" placeholder="End year" />
          <Button type="submit" className="sm:col-span-2">
            Add education
          </Button>
        </form>
      </Card>

      <Card className="mt-4">
        <h2 className="font-medium">Work experience</h2>
        <ul className="mt-3 space-y-2">
          {profile.experiences.map((exp) => (
            <ListItem
              key={exp.id}
              title={`${exp.role} @ ${exp.company}`}
              subtitle={exp.description}
              onDelete={async () => {
                await studentService.deleteExperience(exp.id)
                load()
              }}
            />
          ))}
        </ul>
        <form
          className="mt-4 grid gap-2"
          onSubmit={async (e) => {
            e.preventDefault()
            const fd = new FormData(e.currentTarget)
            await studentService.createExperience({
              company: fd.get('company'),
              role: fd.get('role'),
              description: fd.get('description'),
              start_date: fd.get('start_date') || null,
              end_date: fd.get('end_date') || null,
              is_current: fd.get('is_current') === 'on',
            })
            e.currentTarget.reset()
            load()
            toast.success('Experience added')
          }}
        >
          <Input name="company" placeholder="Company" required />
          <Input name="role" placeholder="Role" required />
          <Textarea name="description" placeholder="Description" rows={2} />
          <div className="grid gap-2 sm:grid-cols-2">
            <Input name="start_date" type="date" />
            <Input name="end_date" type="date" />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input name="is_current" type="checkbox" /> Currently working here
          </label>
          <Button type="submit">Add experience</Button>
        </form>
      </Card>

      <Card className="mt-4">
        <h2 className="font-medium">Certifications</h2>
        <ul className="mt-3 space-y-2">
          {profile.certifications.map((cert) => (
            <ListItem
              key={cert.id}
              title={cert.name}
              subtitle={cert.issuer}
              onDelete={async () => {
                await studentService.deleteCertification(cert.id)
                load()
              }}
            />
          ))}
        </ul>
        <form
          className="mt-4 grid gap-2 sm:grid-cols-2"
          onSubmit={async (e) => {
            e.preventDefault()
            const fd = new FormData(e.currentTarget)
            await studentService.createCertification({
              name: fd.get('name'),
              issuer: fd.get('issuer'),
              issue_date: fd.get('issue_date') || null,
              credential_url: fd.get('credential_url'),
            })
            e.currentTarget.reset()
            load()
            toast.success('Certification added')
          }}
        >
          <Input name="name" placeholder="Certification name" required />
          <Input name="issuer" placeholder="Issuer" required />
          <Input name="issue_date" type="date" />
          <Input name="credential_url" placeholder="Credential URL" />
          <Button type="submit" className="sm:col-span-2">
            Add certification
          </Button>
        </form>
      </Card>

      <Card className="mt-4">
        <h2 className="font-medium">Projects</h2>
        <ul className="mt-3 space-y-2">
          {profile.projects.map((proj) => (
            <ListItem
              key={proj.id}
              title={proj.title}
              subtitle={proj.technologies}
              onDelete={async () => {
                await studentService.deleteProject(proj.id)
                load()
              }}
            />
          ))}
        </ul>
        <form
          className="mt-4 grid gap-2"
          onSubmit={async (e) => {
            e.preventDefault()
            const fd = new FormData(e.currentTarget)
            await studentService.createProject({
              title: fd.get('title'),
              description: fd.get('description'),
              technologies: fd.get('technologies'),
              project_url: fd.get('project_url'),
              start_date: fd.get('start_date') || null,
              end_date: fd.get('end_date') || null,
            })
            e.currentTarget.reset()
            load()
            toast.success('Project added')
          }}
        >
          <Input name="title" placeholder="Project title" required />
          <Textarea name="description" placeholder="Description" rows={2} required />
          <Input name="technologies" placeholder="Technologies (comma-separated)" />
          <Input name="project_url" placeholder="Project URL" />
          <div className="grid gap-2 sm:grid-cols-2">
            <Input name="start_date" type="date" />
            <Input name="end_date" type="date" />
          </div>
          <Button type="submit">Add project</Button>
        </form>
      </Card>
    </DashboardLayout>
  )
}
