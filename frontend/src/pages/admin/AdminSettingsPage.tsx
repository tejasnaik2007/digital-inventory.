import { useAuth } from '../../contexts/AuthContext'
import toast from 'react-hot-toast'

export default function AdminSettingsPage() {
  const { user } = useAuth()
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-navy-900">Settings</h1>
        <p className="text-navy-600 mt-1">Manage your admin account</p>
      </div>
      <div className="card space-y-4">
        <div>
          <label className="label">Name</label>
          <input className="input-field" defaultValue={user?.name} />
        </div>
        <div>
          <label className="label">Email</label>
          <input className="input-field" defaultValue={user?.email} disabled />
        </div>
        <button className="btn-primary" onClick={() => toast.success('Settings saved (demo)')}>Save Changes</button>
      </div>
    </div>
  )
}
