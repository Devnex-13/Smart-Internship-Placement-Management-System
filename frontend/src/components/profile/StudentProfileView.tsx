import type { ReactNode } from 'react'
import { ExternalLink, FileText, GraduationCap, Briefcase, Award, FolderGit2 } from 'lucide-react'
import type { StudentProfile } from '../../types'
import { ProgressBar } from '../ui/ProgressBar'

function Section({
  title,
  icon,
  children,
}: {
  title: string
  icon: ReactNode
  children: ReactNode
}) {
  return (
    <section className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
        {icon}
        {title}
      </h3>
      {children}
    </section>
  )
}

export function StudentProfileView({ profile }: { profile: StudentProfile }) {
  const { user } = profile
  const fullName = `${user.first_name} ${user.last_name}`.trim()

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
          {profile.profile_photo ? (
            <img src={profile.profile_photo} alt={fullName} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-2xl font-semibold text-slate-400">
              {user.first_name?.[0]}
              {user.last_name?.[0]}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-semibold">{fullName}</h2>
          {profile.headline ? <p className="text-slate-600 dark:text-slate-300">{profile.headline}</p> : null}
          <p className="mt-1 text-sm text-slate-500">{user.email}</p>
          <div className="mt-2 flex flex-wrap gap-2 text-sm text-slate-500">
            {profile.location ? <span>{profile.location}</span> : null}
            {profile.phone ? <span>• {profile.phone}</span> : null}
            <span>• Resume score {profile.resume_score}%</span>
          </div>
          <div className="mt-3 max-w-md">
            <ProgressBar value={profile.profile_completion} />
            <p className="mt-1 text-xs text-slate-500">Profile {profile.profile_completion}% complete</p>
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-sm">
            {profile.linkedin_url ? (
              <a href={profile.linkedin_url} target="_blank" rel="noreferrer" className="text-brand-600 hover:underline">
                LinkedIn <ExternalLink className="inline" size={12} />
              </a>
            ) : null}
            {profile.github_url ? (
              <a href={profile.github_url} target="_blank" rel="noreferrer" className="text-brand-600 hover:underline">
                GitHub <ExternalLink className="inline" size={12} />
              </a>
            ) : null}
            {profile.resume ? (
              <a href={profile.resume} target="_blank" rel="noreferrer" className="text-brand-600 hover:underline">
                <FileText className="inline" size={14} /> Resume PDF
              </a>
            ) : null}
          </div>
        </div>
      </div>

      {profile.bio ? (
        <Section title="About" icon={null}>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{profile.bio}</p>
        </Section>
      ) : null}

      {profile.skills?.length ? (
        <Section title="Skills" icon={<Award size={16} />}>
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((s) => (
              <span
                key={s.id}
                className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-800 dark:bg-brand-900/30 dark:text-brand-100"
              >
                {s.skill.name} · {s.proficiency}
              </span>
            ))}
          </div>
        </Section>
      ) : null}

      {profile.education?.length ? (
        <Section title="Education" icon={<GraduationCap size={16} />}>
          <ul className="space-y-3">
            {profile.education.map((edu) => (
              <li key={edu.id} className="text-sm">
                <p className="font-medium">{edu.degree}</p>
                <p className="text-slate-500">
                  {edu.institution}
                  {edu.field_of_study ? ` · ${edu.field_of_study}` : ''}
                </p>
                <p className="text-xs text-slate-400">
                  {edu.start_year ?? '—'} – {edu.end_year ?? 'Present'}
                  {edu.grade ? ` · Grade: ${edu.grade}` : ''}
                </p>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {profile.experiences?.length ? (
        <Section title="Experience" icon={<Briefcase size={16} />}>
          <ul className="space-y-3">
            {profile.experiences.map((exp) => (
              <li key={exp.id} className="text-sm">
                <p className="font-medium">
                  {exp.role} @ {exp.company}
                </p>
                {exp.description ? <p className="mt-1 text-slate-500">{exp.description}</p> : null}
                <p className="text-xs text-slate-400">
                  {exp.start_date ?? '—'} – {exp.is_current ? 'Present' : exp.end_date ?? '—'}
                </p>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {profile.certifications?.length ? (
        <Section title="Certifications" icon={<Award size={16} />}>
          <ul className="space-y-2">
            {profile.certifications.map((cert) => (
              <li key={cert.id} className="text-sm">
                <p className="font-medium">{cert.name}</p>
                <p className="text-slate-500">{cert.issuer}</p>
                {cert.credential_url ? (
                  <a href={cert.credential_url} className="text-xs text-brand-600 hover:underline" target="_blank" rel="noreferrer">
                    View credential
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {profile.projects?.length ? (
        <Section title="Projects" icon={<FolderGit2 size={16} />}>
          <ul className="space-y-3">
            {profile.projects.map((proj) => (
              <li key={proj.id} className="text-sm">
                <p className="font-medium">{proj.title}</p>
                <p className="text-slate-500">{proj.description}</p>
                {proj.technologies ? <p className="text-xs text-slate-400">{proj.technologies}</p> : null}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
    </div>
  )
}
