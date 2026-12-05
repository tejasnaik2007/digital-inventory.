import { Download, FileText } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import toast from 'react-hot-toast'

const data = [
  { name: 'Mon', sales: 4200 }, { name: 'Tue', sales: 3800 }, { name: 'Wed', sales: 5100 },
  { name: 'Thu', sales: 4600 }, { name: 'Fri', sales: 6200 }, { name: 'Sat', sales: 7800 }, { name: 'Sun', sales: 5500 },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Reports & Analytics</h1>
          <p className="text-navy-600 mt-1">Business insights and exports</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary" onClick={() => toast('CSV export — connect backend')}><Download className="h-4 w-4" /> Export CSV</button>
          <button className="btn-primary" onClick={() => toast('PDF export — connect backend')}><FileText className="h-4 w-4" /> Export PDF</button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Today Revenue', value: '$2,450' },
          { label: 'This Week', value: '$18,920' },
          { label: 'This Month', value: '$64,300' },
          { label: 'Gross Profit', value: '$21,800' },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <p className="text-sm text-navy-500">{s.label}</p>
            <p className="text-2xl font-bold text-navy-900 mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="font-semibold text-navy-900 mb-4">Weekly Sales</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="sales" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-center text-amber-600 bg-amber-50 rounded-lg py-2">Demo report data</p>
    </div>
  )
}
