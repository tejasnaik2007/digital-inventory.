import { useAuth } from '../../contexts/AuthContext'
import { Package, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function UserDashboard() {
  const { user } = useAuth()
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-navy-900">Welcome, {user?.name}</h1>
        <p className="text-navy-600 mt-1">Your personal dashboard</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        <Link to="/dashboard/products" className="card-hover flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-primary-100 flex items-center justify-center">
            <Package className="h-6 w-6 text-primary-600" />
          </div>
          <div>
            <h3 className="font-semibold text-navy-900">Browse Products</h3>
            <p className="text-sm text-navy-600">View available inventory</p>
          </div>
        </Link>
        <Link to="/dashboard/profile" className="card-hover flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-violet-100 flex items-center justify-center">
            <ShoppingBag className="h-6 w-6 text-violet-600" />
          </div>
          <div>
            <h3 className="font-semibold text-navy-900">Your Profile</h3>
            <p className="text-sm text-navy-600">Update account details</p>
          </div>
        </Link>
      </div>
    </div>
  )
}
