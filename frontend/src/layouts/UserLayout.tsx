import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { Package, LayoutDashboard, User, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { cn } from '../utils/cn'

const links = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Products', href: '/dashboard/products', icon: Package },
  { name: 'Profile', href: '/dashboard/profile', icon: User },
]

export default function UserLayout() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="sm:hidden p-2" onClick={() => setOpen(!open)}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link to="/dashboard" className="flex items-center gap-2">
              <Package className="h-6 w-6 text-primary-600" />
              <span className="font-bold text-navy-900">InventoryPro</span>
            </Link>
          </div>
          <div className="hidden sm:flex items-center gap-6">
            {links.map(l => (
              <Link key={l.href} to={l.href} className={cn('text-sm font-medium', location.pathname === l.href ? 'text-primary-600' : 'text-navy-600 hover:text-primary-600')}>
                {l.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-navy-600 hidden sm:block">{user?.name}</span>
            <button onClick={() => { logout(); navigate('/login') }} className="btn-ghost text-sm">
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>
        {open && (
          <div className="sm:hidden border-t px-4 py-3 space-y-2">
            {links.map(l => (
              <Link key={l.href} to={l.href} onClick={() => setOpen(false)} className="block py-2 text-navy-700">{l.name}</Link>
            ))}
          </div>
        )}
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
