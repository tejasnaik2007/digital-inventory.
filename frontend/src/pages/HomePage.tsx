import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Package, BarChart3, ShoppingCart, Users, Shield, Zap,
  ArrowRight, CheckCircle2, TrendingUp, Boxes, FileText, Star
} from 'lucide-react'

const features = [
  {
    icon: Boxes,
    title: 'Inventory Management',
    description: 'Track stock levels in real-time, set low-stock alerts, and manage products with ease. Never run out of your best sellers again.',
  },
  {
    icon: ShoppingCart,
    title: 'Sales Tracking',
    description: 'Record sales, generate invoices, and automatically update inventory. Get a clear view of your revenue and profits.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reports',
    description: 'Beautiful charts and insights into your business performance. Export reports as CSV or PDF whenever you need them.',
  },
  {
    icon: Users,
    title: 'Customer & Supplier CRM',
    description: 'Keep track of customers and suppliers in one place. View purchase history and build stronger business relationships.',
  },
  {
    icon: Shield,
    title: 'Secure & Reliable',
    description: 'Role-based access control, encrypted data, and secure authentication. Your business data stays protected.',
  },
  {
    icon: Zap,
    title: 'Fast & Modern',
    description: 'Lightning-fast interface built with the latest technology. Works beautifully on desktop, tablet, and mobile.',
  },
]

const steps = [
  { step: '01', title: 'Create Your Account', description: 'Sign up in seconds with email or Google. Set up your business profile.' },
  { step: '02', title: 'Add Your Products', description: 'Import or manually add products with images, prices, stock levels and suppliers.' },
  { step: '03', title: 'Start Selling', description: 'Record sales, generate invoices, and watch your inventory update automatically.' },
  { step: '04', title: 'Analyze & Grow', description: 'Use powerful reports and insights to make smarter business decisions.' },
]

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Retail Store Owner',
    content: 'InventoryPro transformed how we manage stock. We reduced stockouts by 80% in the first month.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  },
  {
    name: 'Marcus Johnson',
    role: 'Wholesale Distributor',
    content: 'The sales tracking and automatic stock updates save us hours every week. Highly recommended.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
  {
    name: 'Priya Patel',
    role: 'E-commerce Founder',
    content: 'Beautiful interface, powerful features. The analytics alone are worth it. Our team loves it.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
  },
]

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
}

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-primary-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 to-primary-900/80"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-sm mb-6">
                <TrendingUp className="h-4 w-4 text-primary-300" />
                Trusted by growing businesses
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                Take Control of Your{' '}
                <span className="bg-gradient-to-r from-primary-300 to-blue-300 bg-clip-text text-transparent">
                  Inventory
                </span>
                .{' '}
                Grow Your Business.
              </h1>
              <p className="mt-6 text-lg text-navy-200 max-w-xl leading-relaxed">
                Manage products, track sales, monitor stock and understand your business performance with one intelligent platform designed for modern businesses.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/register" className="btn-primary !text-base !px-8 !py-3.5">
                  Get Started Free
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link to="/features" className="btn-secondary !bg-white/10 !border-white/20 !text-white hover:!bg-white/20 !text-base !px-8 !py-3.5">
                  Explore Features
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-6 text-sm text-navy-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  No credit card required
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  Free forever plan
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                  alt="Dashboard preview"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent"></div>
              </div>
              {/* Floating cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-6 -left-6 glass rounded-xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-navy-400">Monthly Revenue</p>
                    <p className="text-lg font-bold text-navy-900">$48,290</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900">
              Everything you need to manage inventory
            </h2>
            <p className="mt-4 text-lg text-navy-600">
              Powerful features designed to help you stay organized, sell more, and make data-driven decisions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-hover group"
              >
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-navy-900 mb-2">{feature.title}</h3>
                <p className="text-navy-600 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900">How It Works</h2>
            <p className="mt-4 text-lg text-navy-600">
              Get up and running in minutes. No complicated setup required.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                <div className="text-5xl font-bold text-primary-100 mb-4">{item.step}</div>
                <h3 className="text-lg font-semibold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-navy-600 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits / CTA band */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Why businesses choose InventoryPro
              </h2>
              <ul className="space-y-4">
                {[
                  'Real-time stock updates after every sale',
                  'Beautiful, actionable analytics dashboard',
                  'Generate professional invoices in seconds',
                  'Role-based access for your team',
                  'Works on any device — desktop, tablet, phone',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary-200 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80"
                alt="Business growth"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials (Demo) */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900">Loved by business owners</h2>
            <p className="mt-4 text-lg text-navy-600">
              See what people are saying about InventoryPro
            </p>
            <p className="mt-2 text-xs text-amber-600 font-medium bg-amber-50 inline-block px-3 py-1 rounded-full">
              Demo testimonials — illustrative only
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-navy-600 text-sm leading-relaxed mb-6">"{t.content}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-navy-900 text-sm">{t.name}</p>
                    <p className="text-xs text-navy-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-navy-950 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ready to take control of your inventory?
            </h2>
            <p className="text-lg text-navy-300 mb-10 max-w-2xl mx-auto">
              Join thousands of businesses already using InventoryPro to manage stock, track sales, and grow faster.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/register" className="btn-primary !text-base !px-8 !py-3.5">
                Start Free Today
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/admin/login" className="btn-secondary !bg-transparent !border-white/30 !text-white hover:!bg-white/10 !text-base !px-8 !py-3.5">
                Admin Login
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
