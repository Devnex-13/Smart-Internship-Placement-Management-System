import type { ReactNode } from 'react'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'
import type { UserRole } from '../../types'

export function DashboardLayout({ role, children }: { role: UserRole; children: ReactNode }) {
  return (
    <div className="min-h-full">
      <Navbar />
      <div className="mx-auto flex max-w-7xl">
        <Sidebar role={role} />
        <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  )
}

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-full">
      <Navbar />
      <main>{children}</main>
    </div>
  )
}
