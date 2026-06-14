import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { applicationService } from '../../services/portalService'
import type { StudentProfile } from '../../types'
import { Button } from '../ui/Button'
import { StudentProfileView } from './StudentProfileView'

export function ApplicantProfileModal({
  studentId,
  initialProfile,
  onClose,
}: {
  studentId: number
  initialProfile?: StudentProfile
  onClose: () => void
}) {
  const [profile, setProfile] = useState<StudentProfile | null>(initialProfile ?? null)
  const [loading, setLoading] = useState(!initialProfile)

  useEffect(() => {
    if (initialProfile) return
    setLoading(true)
    applicationService
      .applicantProfile(studentId)
      .then(setProfile)
      .finally(() => setLoading(false))
  }, [studentId, initialProfile])

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Applicant profile</h2>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close">
            <X size={18} />
          </Button>
        </div>
        {loading ? <p className="text-sm text-slate-500">Loading profile...</p> : null}
        {profile ? <StudentProfileView profile={profile} /> : null}
      </div>
    </div>
  )
}
