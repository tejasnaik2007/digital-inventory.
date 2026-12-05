import { motion } from 'framer-motion'
import {
  Package, ShoppingCart, DollarSign, TrendingUp, AlertTriangle, PackageX, ArrowUpRight, ArrowDownRight
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const stats = [
  { name: 'Total Products', value: '1,248', change: '+12%', up: true, icon: Package, color: 'from-blue-500 to-blue-600' },
  { name: 'Total Stock', value: '8,432', change: '+5%', up: true, icon: Package, color: 'from-indigo-500 to-indigo-600' },
  { name: 'Total Sales', value: '3,891', change: '+18%', up: true, icon: ShoppingCart, color: 'from-emerald-500 to-emerald-600' },
  { name: 'Revenue', value: '$128,450', change: '+22%', up: true, icon: DollarSign, color: 'from-violet-500 to-violet-600' },
  { name: 'Profit', value: '$42,180', change: '+15%', up: true, icon: TrendingUp, color: 'from-cyan-500 to-cyan-600' },
  { name: 'Low Stock', value: '23', change: '-3', up: false, icon: AlertTriangle, color: 'from-amber-500 to-amber-600' },
  { name: 'Out of Stock', value: '7', change: '+2', up: false, icon: PackageX, color: 'from-red-500 to-red-600' },
]

const monthlyData = [
  { month: 'Jan', revenue: 18500, profit: 6200 },
  { month: 'Feb', revenue: 22400, profit: 7800 },
  { month: 'Mar', revenue: 19800, profit: 6900 },
  { month: 'Apr', revenue: 25600, profit: 9100 },
  { month: 'May', revenue: 28900, profit: 10200 },
  { month: 'Jun', revenue: 31200, profit: 11500 },
]

const categoryData = [
  { name: 'Electronics', value: 35 },
  { name: 'Clothing', value: 25 },
  { name: 'Home', value: 18 },
  { name: 'Sports', value: 12 },
  { name: 'Other', value: 10 },
]

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#6b7280']

const recentSales = [
  { id: 'INV-1042', customer: 'Sarah Chen', amount: 450, items: 3, date: '2 hours ago' },
  { id: 'INV-1041', customer: 'Marcus J.', amount: 1280, items: 5, date: '4 hours ago' },
  { id: 'INV-1040', customer: 'Priya Patel', amount: 320, items: 2, date: '6 hours ago' },
  { id: 'INV-1039', customer: 'James Wilson', amount: 890, items: 4, date: 'Yesterday' },
  { id: 'INV-1038', customer: 'Emily Davis', amount: 156, items: 1, date: 'Yesterday' },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-navy-900">Dashboard</h1>
        <p className="text-navy-600 mt-1">Welcome back! Here's what's happening with your store.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="stat-card"
          >
            <div className={`absolute top-0 right-0 h-20 w-20 rounded-bl-full bg-gradient-to-br ${stat.color} opacity-10`} />
            <div className="flex items-start justify-between">
              <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <span className={`flex items-center gap-0.5 text-xs font-medium ${stat.up ? 'text-emerald-600' : 'text-red-600'}`}>
                {stat.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {stat.change}
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold text-navy-900">{stat.value}</p>
            <p className="text-xs text-navy-500 mt-0.5">{stat.name}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <h3 className="font-semibold text-navy-900 mb-4">Revenue & Profit Overview</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorProf" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              <Legend />
              <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fill="url(#colorRev)" strokeWidth={2} name="Revenue" />
              <Area type="monotone" dataKey="profit" stroke="#10b981" fill="url(#colorProf)" strokeWidth={2} name="Profit" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="font-semibold text-navy-900 mb-4">Category Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Sales + Best Sellers */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-navy-900">Recent Transactions</h3>
            <a href="/admin/sales" className="text-sm text-primary-600 hover:underline">View all</a>
          </div>
          <div className="space-y-3">
            {recentSales.map((sale) => (
              <div key={sale.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-navy-900">{sale.customer}</p>
                  <p className="text-xs text-navy-500">{sale.id} · {sale.items} items · {sale.date}</p>
                </div>
                <p className="text-sm font-semibold text-navy-900">${sale.amount}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="font-semibold text-navy-900 mb-4">Weekly Sales</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={[
              { day: 'Mon', sales: 42 }, { day: 'Tue', sales: 58 }, { day: 'Wed', sales: 35 },
              { day: 'Thu', sales: 67 }, { day: 'Fri', sales: 89 }, { day: 'Sat', sales: 112 }, { day: 'Sun', sales: 78 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              <Bar dataKey="sales" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-xs text-center text-amber-600 bg-amber-50 rounded-lg py-2">
        Demo data shown — connect backend for live statistics
      </p>
    </div>
  )
}
