import { motion } from 'framer-motion'
import { Package, BarChart3, ShoppingCart, Users, Shield, Zap, FileText, Bell } from 'lucide-react'
import { Link } from 'react-router-dom'

const features = [
  { icon: Package, title: 'Smart Inventory', desc: 'Real-time stock tracking, low-stock alerts, barcode support and multi-location ready.' },
  { icon: ShoppingCart, title: 'Sales & Invoicing', desc: 'Create sales, auto-calculate totals & profit, generate professional PDF invoices.' },
  { icon: BarChart3, title: 'Analytics Dashboard', desc: 'Beautiful charts for revenue, best sellers, category performance and trends.' },
  { icon: Users, title: 'Customer CRM', desc: 'Store customer details, view purchase history and lifetime value.' },
  { icon: Shield, title: 'Role-based Access', desc: 'Separate admin and user portals with secure authentication.' },
  { icon: Zap, title: 'Lightning Fast', desc: 'Modern React stack with smooth animations and mobile-first design.' },
  { icon: FileText, title: 'Reports & Export', desc: 'Daily, weekly, monthly reports. Export to CSV or PDF in one click.' },
  { icon: Bell, title: 'Smart Alerts', desc: 'Get notified when stock is low or items go out of stock.' },
]

export default function FeaturesPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl font-bold text-navy-900">Powerful Features</h1>
          <p className="mt-4 text-lg text-navy-600 max-w-2xl mx-auto">
            Everything you need to run a modern inventory and sales operation in one beautiful platform.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="card-hover">
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white mb-4">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-navy-900 mb-2">{f.title}</h3>
              <p className="text-sm text-navy-600">{f.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link to="/register" className="btn-primary">Get Started Free</Link>
        </div>
      </div>
    </div>
  )
}
