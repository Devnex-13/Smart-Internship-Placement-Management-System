import { Link, NavLink } from 'react-router-dom'
import { BriefcaseBusiness, Moon, Sun } from 'lucide-react'
import { Button } from '../ui/Button'
import { useAuth } from '../../contexts/AuthContext'
import { useTheme } from '../../contexts/ThemeContext'

export function Navbar() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <span className="rounded-lg bg-brand-600 p-1.5 text-white">
            <BriefcaseBusiness size={18} />
          </span>
          <span>SIPMS</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          <NavLink to="/jobs" className="text-slate-600 hover:text-brand-600 dark:text-slate-300">
            Opportunities
          </NavLink>
          <NavLink to="/about" className="text-slate-600 hover:text-brand-600 dark:text-slate-300">
            About
          </NavLink>
          <NavLink to="/contact" className="text-slate-600 hover:text-brand-600 dark:text-slate-300">
            Contact
          </NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </Button>
          {user ? (
            <>
              <Link to={`/${user.role}/dashboard`}>
                <Button variant="secondary" size="sm">
                  Dashboard
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Get Started</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
