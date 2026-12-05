import { useAuth } from '../../contexts/AuthContext'
import toast from 'react-hot-toast'

export default function UserProfilePage() {
  const { user, updateProfile } = useAuth()
  return (
    <div className="max-w-lg space-y-6">
      <h1 className="text-2xl font-bold text-navy-900">Profile</h1>
      <div className="card space-y-4">
        <div className="flex items-center gap-4">
          <img src={user?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'} className="h-16 w-16 rounded-full object-cover" alt="" />
          <div>
            <p className="font-semibold">{user?.name}</p>
            <p className="text-sm text-navy-500">{user?.email}</p>
          </div>
        </div>
        <div>
          <label className="label">Name</label>
          <input className="input-field" defaultValue={user?.name} id="name" />
        </div>
        <div>
          <label className="label">Email</label>
          <input className="input-field" defaultValue={user?.email} disabled />
        </div>
        <button className="btn-primary" onClick={() => {
          const name = (document.getElementById('name') as HTMLInputElement).value
          updateProfile({ name })
          toast.success('Profile updated')
        }}>Save Changes</button>
      </div>
    </div>
  )
}
