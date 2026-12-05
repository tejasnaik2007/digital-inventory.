import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function AboutPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold text-navy-900 mb-6">About InventoryPro</h1>
          <p className="text-lg text-navy-600 leading-relaxed mb-6">
            InventoryPro is a modern Digital Inventory and Sales Management System built for growing businesses. 
            We believe managing stock and sales shouldn't be complicated or expensive.
          </p>
          <p className="text-navy-600 leading-relaxed mb-6">
            Our platform combines beautiful design with powerful features — real-time inventory tracking, 
            automated stock updates, professional invoicing, customer management, supplier tracking, 
            and insightful analytics — all in one place.
          </p>
          <div className="card my-10">
            <h2 className="text-xl font-semibold text-navy-900 mb-4">Our Mission</h2>
            <p className="text-navy-600">
              To give every business owner the tools they need to take control of their inventory, 
              understand their numbers, and grow with confidence.
            </p>
          </div>
          <Link to="/register" className="btn-primary">Start Your Free Account</Link>
        </motion.div>
      </div>
    </div>
  )
}
