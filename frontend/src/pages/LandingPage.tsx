import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { PublicLayout } from '../components/layout/DashboardLayout'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

export default function LandingPage() {
  return (
    <PublicLayout>
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:py-24 sm:px-6">
          <div className="animate-fade-in-up">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:bg-brand-700/20 dark:text-brand-100">
              <Sparkles size={14} /> AI-Powered Placement Intelligence
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Launch your career with a smarter internship & placement portal
            </h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              Enterprise-grade hiring workflows for students, recruiters, and administrators — inspired by
              modern career platforms.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register">
                <Button size="lg">
                  Create account <ArrowRight className="ml-2" size={16} />
                </Button>
              </Link>
              <Link to="/jobs">
                <Button size="lg" variant="secondary">
                  Browse opportunities
                </Button>
              </Link>
            </div>
          </div>
          <Card className="animate-fade-in-up bg-gradient-to-br from-white to-brand-50 dark:from-slate-900 dark:to-slate-800">
            <h2 className="text-lg font-semibold">Why SIPMS?</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <li>• Resume score analyzer & skill gap insights</li>
              <li>• Personalized job & internship recommendations</li>
              <li>• Real-time application tracking pipeline</li>
              <li>• Recruiter shortlist, reject, and hire workflows</li>
              <li>• Admin analytics with placement statistics</li>
            </ul>
          </Card>
        </div>
      </section>
    </PublicLayout>
  )
}
