import { Plus, Search, Edit2, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'

const customers = [
  { id: '1', name: 'Sarah Chen', email: 'sarah@email.com', phone: '+1 555-0101', orders: 12, spent: 2450 },
  { id: '2', name: 'Marcus Johnson', email: 'marcus@email.com', phone: '+1 555-0102', orders: 8, spent: 1890 },
  { id: '3', name: 'Priya Patel', email: 'priya@email.com', phone: '+1 555-0103', orders: 15, spent: 3200 },
  { id: '4', name: 'James Wilson', email: 'james@email.com', phone: '+1 555-0104', orders: 5, spent: 980 },
]

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Customers</h1>
          <p className="text-navy-600 mt-1">Manage customer relationships</p>
        </div>
        <button className="btn-primary" onClick={() => toast('Add customer — connect backend')}><Plus className="h-4 w-4" /> Add Customer</button>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-left text-navy-500">
              <th className="pb-3 font-medium">Name</th>
              <th className="pb-3 font-medium">Email</th>
              <th className="pb-3 font-medium">Phone</th>
              <th className="pb-3 font-medium">Orders</th>
              <th className="pb-3 font-medium">Total Spent</th>
              <th className="pb-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="py-3 font-medium">{c.name}</td>
                <td className="py-3 text-navy-600">{c.email}</td>
                <td className="py-3 text-navy-600">{c.phone}</td>
                <td className="py-3">{c.orders}</td>
                <td className="py-3 font-semibold">${c.spent}</td>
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
