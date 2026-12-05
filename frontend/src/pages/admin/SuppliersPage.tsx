import { Plus, Edit2, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'

const suppliers = [
  { id: '1', name: 'TechSupply Co.', email: 'orders@techsupply.com', phone: '+1 555-0201', products: 45 },
  { id: '2', name: 'Fashion Wholesale', email: 'info@fashionw.com', phone: '+1 555-0202', products: 120 },
  { id: '3', name: 'Home Essentials Ltd', email: 'sales@homeess.com', phone: '+1 555-0203', products: 67 },
]

export default function SuppliersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Suppliers</h1>
          <p className="text-navy-600 mt-1">Manage your suppliers</p>
        </div>
        <button className="btn-primary" onClick={() => toast('Add supplier — connect backend')}><Plus className="h-4 w-4" /> Add Supplier</button>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-left text-navy-500">
              <th className="pb-3 font-medium">Name</th>
              <th className="pb-3 font-medium">Email</th>
              <th className="pb-3 font-medium">Phone</th>
              <th className="pb-3 font-medium">Products</th>
              <th className="pb-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map(s => (
              <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="py-3 font-medium">{s.name}</td>
                <td className="py-3 text-navy-600">{s.email}</td>
                <td className="py-3 text-navy-600">{s.phone}</td>
                <td className="py-3">{s.products}</td>
                <td className="py-3">
                  <div className="flex gap-1">
                    <button className="p-1.5 rounded-lg hover:bg-primary-50 text-primary-600"><Edit2 className="h-4 w-4" /></button>
                    <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
