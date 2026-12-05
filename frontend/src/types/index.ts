export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  description?: string;
  purchasePrice: number;
  sellingPrice: number;
  quantity: number;
  minStockLevel: number;
  image?: string;
  supplier?: string;
  supplierId?: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  productCount?: number;
}

export interface Customer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  totalSpent: number;
  totalOrders: number;
  createdAt: string;
}

export interface Supplier {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  productsCount?: number;
  createdAt: string;
}

export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Sale {
  id: string;
  invoiceNumber: string;
  customerId?: string;
  customerName?: string;
  items: SaleItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  profit: number;
  paymentMethod: 'cash' | 'card' | 'bank_transfer' | 'other';
  status: 'completed' | 'pending' | 'cancelled';
  createdAt: string;
  createdBy?: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalStock: number;
  totalSales: number;
  totalRevenue: number;
  totalProfit: number;
  lowStock: number;
  outOfStock: number;
  recentSales: Sale[];
  monthlyRevenue: { month: string; revenue: number; profit: number }[];
  categoryDistribution: { name: string; value: number }[];
  bestSellers: { name: string; quantity: number; revenue: number }[];
}

export interface AuthResponse {
  user: User;
  token?: string;
  message?: string;
}
