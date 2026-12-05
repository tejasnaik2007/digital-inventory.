import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Edit2, Trash2, Package } from 'lucide-react'
import toast from 'react-hot-toast'

const demoProducts = [
  { id: '1', name: 'Wireless Headphones', sku: 'WH-001', category: 'Electronics', price: 89.99, stock: 145, status: 'in_stock', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop' },
  { id: '2', name: 'Running Shoes', sku: 'RS-042', category: 'Sports', price: 129.00, stock: 8, status: 'low_stock', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop' },
  { id: '3', name: 'Cotton T-Shirt', sku: 'CT-118', category: 'Clothing', price: 24.99, stock: 0, status: 'out_of_stock', image: 'https://images.unsplash.com/photo-1521572163474-685c0b4ff0b4?w=100&h=100&fit=crop' },
  { id: '4', name: 'Smart Watch', sku: 'SW-007', category: 'Electronics', price: 199.00, stock: 56, status: 'in_stock', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop' },
  { id: '5', name: 'Desk Lamp', sku: 'DL-221', category: 'Home', price: 45.50, stock: 32, status: 'in_stock', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=100&h=100&fit=crop' },
]

const statusBadge = {
  in_stock: 'badge-success',
  low_stock: 'badge-warning',
  out_of_stock: 'badge-danger',
}

export default function ProductsPage() {
  const [search, setSearch] = useState('')
  const [products] = useState(demoProducts)

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Products</h1>
          <p className="text-navy-600 mt-1">Manage your inventory products</p>
        </div>
        <button className="btn-primary" onClick={() => toast('Add product modal — connect backend')}>
          <Plus className="h-4 w-4" /> Add Product
        </button>
      </div>

      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input className="input-field pl-10" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-navy-500">
                <th className="pb-3 font-medium">Product</th>
                <th className="pb-3 font-medium">SKU</th>
                <th className="pb-3 font-medium">Category</th>
                <th className="pb-3 font-medium">Price</th>
                <th className="pb-3 font-medium">Stock</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                      <span className="font-medium text-navy-900">{p.name}</span>
                    </div>
                  </td>
                  <td className="py-3 text-navy-600">{p.sku}</td>
                  <td className="py-3 text-navy-600">{p.category}</td>
                  <td className="py-3 font-medium">${p.price.toFixed(2)}</td>
                  <td className="py-3">{p.stock}</td>
                  <td className="py-3">
                    <span className={statusBadge[p.status as keyof typeof statusBadge]}>
                      {p.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <button className="p-1.5 rounded-lg hover:bg-primary-50 text-primary-600" onClick={() => toast('Edit — connect backend')}><Edit2 className="h-4 w-4" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-600" onClick={() => toast('Delete — connect backend')}><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-xs text-center text-amber-600 bg-amber-50 rounded-lg py-2">Demo products — backend connection required for full CRUD</p>
    </div>
  )
}
