import { NavLink } from 'react-router-dom'
import clsx from 'clsx'
import type { UserRole } from '../../types'

const linksByRole: Record<UserRole, { to: string; label: string }[]> = {
  student: [
    { to: '/student/dashboard', label: 'Dashboard' },
    { to: '/student/profile', label: 'Profile' },
    { to: '/jobs', label: 'Jobs & Internships' },
    { to: '/student/applications', label: 'Applications' },
  ],
  recruiter: [
    { to: '/recruiter/dashboard', label: 'Dashboard' },
    { to: '/recruiter/profile', label: 'Company Profile' },
    { to: '/recruiter/jobs', label: 'Manage Postings' },
    { to: '/recruiter/applications', label: 'Applicants' },
  ],
  admin: [
    { to: '/admin/dashboard', label: 'Analytics' },
    { to: '/admin/users', label: 'Users' },
    { to: '/admin/students', label: 'Students' },
    { to: '/admin/recruiters', label: 'Recruiters' },
    { to: '/admin/jobs', label: 'Jobs' },
    { to: '/admin/applications', label: 'Applications' },
    { to: '/admin/account', label: 'My account' },
  ],
}

export function Sidebar({ role }: { role: UserRole }) {
  const links = linksByRole[role]
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:block">
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Workspace</p>
      <nav className="space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              clsx(
                'block rounded-xl px-3 py-2 text-sm font-medium transition',
                isActive
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-700/20 dark:text-brand-100'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
              )
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
