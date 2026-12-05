const products = [
  { name: 'Wireless Headphones', price: 89.99, stock: 145, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop' },
  { name: 'Smart Watch', price: 199.00, stock: 56, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop' },
  { name: 'Running Shoes', price: 129.00, stock: 8, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop' },
  { name: 'Desk Lamp', price: 45.50, stock: 32, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=200&h=200&fit=crop' },
]

export default function UserProductsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-navy-900">Available Products</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map(p => (
          <div key={p.name} className="card-hover overflow-hidden p-0">
            <img src={p.image} alt={p.name} className="w-full h-40 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold text-navy-900">{p.name}</h3>
              <p className="text-primary-600 font-bold mt-1">${p.price}</p>
              <p className="text-xs text-navy-500 mt-1">{p.stock} in stock</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
