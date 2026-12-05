import { motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    toast.success('Message sent! We will get back to you soon.')
    setForm({ name: '', email: '', message: '' })
    setLoading(false)
  }

  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl font-bold text-navy-900">Contact Us</h1>
          <p className="mt-4 text-lg text-navy-600">Have questions? We'd love to hear from you.</p>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-xl bg-primary-100 flex items-center justify-center"><Mail className="h-5 w-5 text-primary-600" /></div>
              <div><h3 className="font-semibold text-navy-900">Email</h3><p className="text-navy-600">support@inventorypro.demo</p></div>
            </div>
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-xl bg-primary-100 flex items-center justify-center"><Phone className="h-5 w-5 text-primary-600" /></div>
              <div><h3 className="font-semibold text-navy-900">Phone</h3><p className="text-navy-600">+1 (555) 000-0000</p></div>
            </div>
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-xl bg-primary-100 flex items-center justify-center"><MapPin className="h-5 w-5 text-primary-600" /></div>
              <div><h3 className="font-semibold text-navy-900">Office</h3><p className="text-navy-600">123 Business Ave, Suite 100<br />San Francisco, CA 94107</p></div>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="card space-y-5">
            <div>
              <label className="label">Name</label>
              <input className="input-field" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
            <div>
              <label className="label">Email</label>
              <input type="email" className="input-field" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
            </div>
            <div>
              <label className="label">Message</label>
              <textarea className="input-field min-h-[120px]" value={form.message} onChange={e => setForm({...form, message: e.target.value})} required />
            </div>
            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
