import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Eye, Download, FileText } from 'lucide-react'
import toast from 'react-hot-toast'

const demoSales = [
  { id: 'INV-1042', customer: 'Sarah Chen', items: 3, total: 450.00, profit: 120.00, method: 'Card', date: '2025-12-05', status: 'completed' },
  { id: 'INV-1041', customer: 'Marcus Johnson', items: 5, total: 1280.00, profit: 340.00, method: 'Cash', date: '2025-12-05', status: 'completed' },
  { id: 'INV-1040', customer: 'Priya Patel', items: 2, total: 320.00, profit: 85.00, method: 'Card', date: '2025-12-04', status: 'completed' },
  { id: 'INV-1039', customer: 'James Wilson', items: 4, total: 890.00, profit: 210.00, method: 'Bank', date: '2025-12-04', status: 'completed' },
  { id: 'INV-1038', customer: 'Emily Davis', items: 1, total: 156.00, profit: 42.00, method: 'Cash', date: '2025-12-03', status: 'completed' },
]

export default function SalesPage() {
  const [search, setSearch] = useState('')

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Sales</h1>
          <p className="text-navy-600 mt-1">View and manage sales transactions</p>
        </div>
        <button className="btn-primary" onClick={() => toast('Create sale — connect backend')}>
          <Plus className="h-4 w-4" /> New Sale
        </button>
      </div>

      <div className="card">
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input className="input-field pl-10" placeholder="Search by invoice or customer..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-navy-500">
                <th className="pb-3 font-medium">Invoice</th>
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Items</th>
                <th className="pb-3 font-medium">Total</th>
                <th className="pb-3 font-medium">Profit</th>
                <th className="pb-3 font-medium">Payment</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {demoSales.map((s, i) => (
                <motion.tr key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 font-medium text-primary-600">{s.id}</td>
                  <td className="py-3">{s.customer}</td>
                  <td className="py-3">{s.items}</td>
                  <td className="py-3 font-semibold">${s.total.toFixed(2)}</td>
                  <td className="py-3 text-emerald-600">${s.profit.toFixed(2)}</td>
                  <td className="py-3"><span className="badge-info">{s.method}</span></td>
                  <td className="py-3 text-navy-500">{s.date}</td>
                  <td className="py-3">
                    <div className="flex gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-primary-50 text-primary-600" onClick={() => toast('View invoice')}><Eye className="h-4 w-4" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-primary-50 text-primary-600" onClick={() => toast('Download PDF')}><Download className="h-4 w-4" /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-xs text-center text-amber-600 bg-amber-50 rounded-lg py-2">Demo sales data — backend required for real transactions & stock updates</p>
    </div>
  )
}
