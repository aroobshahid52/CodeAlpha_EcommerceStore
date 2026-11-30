'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  Plus,
  Edit2,
  Trash2,
  Search,
  CheckCircle2,
  AlertCircle,
  Eye,
  RefreshCw,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Product, Order, User as UserType, AdminStats } from '../../lib/types';
import { api } from '../../lib/api';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, isAdmin, loading: authLoading } = useAuth();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'users'>('overview');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<UserType[]>([]);
  const [loading, setLoading] = useState(true);

  // Product modal (Add / Edit)
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Audio',
    stock: '',
    image: '',
    brand: 'AlphaTech',
    isFeatured: false,
  });

  // Action status message
  const [actionMessage, setActionMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Security check: must be admin
  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      router.push('/login?redirect=/admin');
    }
  }, [user, isAdmin, authLoading, router]);

  // Load admin data
  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [statsRes, productsRes, ordersRes, usersRes] = await Promise.all([
        api.getAdminStats(),
        api.getProducts(),
        api.getAllOrders(),
        api.getAllUsers(),
      ]);

      if (statsRes.success && statsRes.data) setStats(statsRes.data);
      if (productsRes.success && productsRes.data) setProducts(productsRes.data);
      if (ordersRes.success && ordersRes.data) setOrders(ordersRes.data);
      if (usersRes.success && usersRes.data) setUsers(usersRes.data);
    } catch (err) {
      console.error('Failed to load admin dashboard data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      loadAdminData();
    }
  }, [isAdmin]);

  // Handle open add product modal
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      description: '',
      price: '',
      category: 'Audio',
      stock: '10',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
      brand: 'AlphaTech',
      isFeatured: false,
    });
    setProductModalOpen(true);
  };

  // Handle open edit product modal
  const handleOpenEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      description: prod.description,
      price: prod.price.toString(),
      category: prod.category,
      stock: prod.stock.toString(),
      image: prod.image,
      brand: prod.brand || 'AlphaTech',
      isFeatured: prod.isFeatured || false,
    });
    setProductModalOpen(true);
  };

  // Handle save product (create or update)
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        name: productForm.name,
        description: productForm.description,
        price: Number(productForm.price),
        category: productForm.category,
        stock: Number(productForm.stock),
        image: productForm.image,
        brand: productForm.brand,
        isFeatured: productForm.isFeatured,
      };

      if (editingProduct) {
        const res = await api.updateProduct(editingProduct._id, payload);
        if (res.success) {
          setActionMessage({ type: 'success', text: `Product "${productForm.name}" updated successfully!` });
        } else {
          setActionMessage({ type: 'error', text: res.message || 'Update failed' });
        }
      } else {
        const res = await api.createProduct(payload);
        if (res.success) {
          setActionMessage({ type: 'success', text: `Product "${productForm.name}" created successfully!` });
        } else {
          setActionMessage({ type: 'error', text: res.message || 'Creation failed' });
        }
      }

      setProductModalOpen(false);
      loadAdminData();
      setTimeout(() => setActionMessage(null), 3500);
    } catch (err: any) {
      setActionMessage({ type: 'error', text: err.message || 'An error occurred' });
    }
  };

  // Handle delete product
  const handleDeleteProduct = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${name}"?`)) return;

    try {
      const res = await api.deleteProduct(id);
      if (res.success) {
        setActionMessage({ type: 'success', text: `Product "${name}" deleted.` });
        loadAdminData();
      } else {
        setActionMessage({ type: 'error', text: res.message || 'Delete failed' });
      }
      setTimeout(() => setActionMessage(null), 3500);
    } catch (err: any) {
      setActionMessage({ type: 'error', text: err.message });
    }
  };

  // Handle update order status
  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      const res = await api.updateOrderStatus(orderId, status);
      if (res.success) {
        setActionMessage({ type: 'success', text: `Order status changed to "${status}".` });
        loadAdminData();
      } else {
        setActionMessage({ type: 'error', text: res.message || 'Failed to update order status' });
      }
      setTimeout(() => setActionMessage(null), 3500);
    } catch (err: any) {
      setActionMessage({ type: 'error', text: err.message });
    }
  };

  if (authLoading || !isAdmin) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center text-slate-400">
        Verifying administrator privileges...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-dark-700/80 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Admin Management Portal</h1>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-400 border border-emerald-500/30">
              Verified Admin
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time management for catalog products, customer orders, and store analytics
          </p>
        </div>

        <button
          onClick={loadAdminData}
          className="flex items-center gap-1.5 rounded-xl border border-dark-600 bg-dark-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors self-start"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Action Notification Alert */}
      {actionMessage && (
        <div
          className={`flex items-center gap-2.5 rounded-2xl p-4 text-xs ${
            actionMessage.type === 'success'
              ? 'border border-emerald-500/30 bg-emerald-950/30 text-emerald-300'
              : 'border border-red-500/30 bg-red-950/30 text-red-300'
          }`}
        >
          {actionMessage.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
          )}
          <span>{actionMessage.text}</span>
        </div>
      )}

      {/* Metrics Cards */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-dark-700 bg-dark-800 p-5 space-y-2">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium uppercase">Total Revenue</span>
              <DollarSign className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="text-2xl font-extrabold text-white">
              ${stats.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </p>
            <p className="text-[11px] text-emerald-400">Live order earnings</p>
          </div>

          <div className="rounded-2xl border border-dark-700 bg-dark-800 p-5 space-y-2">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium uppercase">Total Orders</span>
              <Package className="h-4 w-4 text-blue-400" />
            </div>
            <p className="text-2xl font-extrabold text-white">{stats.totalOrders}</p>
            <p className="text-[11px] text-slate-400">
              {stats.orderStats.pending} pending fulfillment
            </p>
          </div>

          <div className="rounded-2xl border border-dark-700 bg-dark-800 p-5 space-y-2">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium uppercase">Catalog Products</span>
              <ShoppingCart className="h-4 w-4 text-purple-400" />
            </div>
            <p className="text-2xl font-extrabold text-white">{stats.totalProducts}</p>
            <p className="text-[11px] text-slate-400">Active inventory listings</p>
          </div>

          <div className="rounded-2xl border border-dark-700 bg-dark-800 p-5 space-y-2">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium uppercase">Registered Users</span>
              <Users className="h-4 w-4 text-amber-400" />
            </div>
            <p className="text-2xl font-extrabold text-white">{stats.totalUsers}</p>
            <p className="text-[11px] text-slate-400">Customer base</p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-3 border-b border-dark-700/80 pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeTab === 'overview'
              ? 'bg-emerald-500 text-dark-900 shadow-md shadow-emerald-500/20'
              : 'bg-dark-800 text-slate-300 hover:text-white'
          }`}
        >
          Overview & Insights
        </button>

        <button
          onClick={() => setActiveTab('products')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeTab === 'products'
              ? 'bg-emerald-500 text-dark-900 shadow-md shadow-emerald-500/20'
              : 'bg-dark-800 text-slate-300 hover:text-white'
          }`}
        >
          Products Catalog ({products.length})
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeTab === 'orders'
              ? 'bg-emerald-500 text-dark-900 shadow-md shadow-emerald-500/20'
              : 'bg-dark-800 text-slate-300 hover:text-white'
          }`}
        >
          All Orders ({orders.length})
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeTab === 'users'
              ? 'bg-emerald-500 text-dark-900 shadow-md shadow-emerald-500/20'
              : 'bg-dark-800 text-slate-300 hover:text-white'
          }`}
        >
          Customer Users ({users.length})
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && stats && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Status Distribution */}
          <div className="rounded-3xl border border-dark-700 bg-dark-800 p-6 space-y-4">
            <h3 className="text-base font-bold text-white">Order Pipeline Status</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="rounded-2xl border border-dark-700 bg-dark-900 p-3">
                <p className="text-xl font-bold text-purple-400">{stats.orderStats.pending}</p>
                <p className="text-[11px] text-slate-400">Pending</p>
              </div>
              <div className="rounded-2xl border border-dark-700 bg-dark-900 p-3">
                <p className="text-xl font-bold text-amber-400">{stats.orderStats.processing}</p>
                <p className="text-[11px] text-slate-400">Processing</p>
              </div>
              <div className="rounded-2xl border border-dark-700 bg-dark-900 p-3">
                <p className="text-xl font-bold text-blue-400">{stats.orderStats.shipped}</p>
                <p className="text-[11px] text-slate-400">Shipped</p>
              </div>
              <div className="rounded-2xl border border-dark-700 bg-dark-900 p-3">
                <p className="text-xl font-bold text-emerald-400">{stats.orderStats.delivered}</p>
                <p className="text-[11px] text-slate-400">Delivered</p>
              </div>
            </div>
          </div>

          {/* Low Stock Alerts */}
          <div className="rounded-3xl border border-dark-700 bg-dark-800 p-6 space-y-4">
            <h3 className="text-base font-bold text-white">Low Stock Watchlist</h3>
            {stats.lowStockProducts.length === 0 ? (
              <p className="text-xs text-slate-400">All products have sufficient stock levels.</p>
            ) : (
              <div className="space-y-2">
                {stats.lowStockProducts.map((p) => (
                  <div
                    key={p._id}
                    className="flex items-center justify-between rounded-xl border border-dark-700 bg-dark-900 p-3 text-xs"
                  >
                    <span className="font-semibold text-white truncate max-w-[250px]">{p.name}</span>
                    <span className="font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                      {p.stock} left in stock
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="text-xs text-slate-400">Manage all products stored in MongoDB database</p>
            <button
              onClick={handleOpenAddProduct}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-dark-900 hover:bg-emerald-400 transition-colors shadow-md"
            >
              <Plus className="h-4 w-4" />
              <span>Add New Product</span>
            </button>
          </div>

          <div className="rounded-3xl border border-dark-700 bg-dark-800 overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-dark-900 text-slate-400 border-b border-dark-700 uppercase font-semibold">
                  <tr>
                    <th className="py-3 px-4">Item</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Stock</th>
                    <th className="py-3 px-4">Featured</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-700/60 text-slate-300">
                  {products.map((product) => (
                    <tr key={product._id} className="hover:bg-dark-700/30 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-10 w-10 rounded-lg object-cover bg-dark-900 border border-dark-700 shrink-0"
                          />
                          <div>
                            <p className="font-semibold text-white line-clamp-1 max-w-xs">{product.name}</p>
                            <p className="text-slate-500 text-[11px]">{product.brand || 'AlphaTech'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="rounded-full bg-dark-900 px-2.5 py-0.5 text-[11px] font-medium text-slate-300 border border-dark-700">
                          {product.category}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-bold text-white">${product.price.toFixed(2)}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`font-semibold ${
                            product.stock <= 5 ? 'text-amber-400' : 'text-emerald-400'
                          }`}
                        >
                          {product.stock} units
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {product.isFeatured ? (
                          <span className="text-emerald-400 font-bold">Yes</span>
                        ) : (
                          <span className="text-slate-500">No</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          onClick={() => handleOpenEditProduct(product)}
                          className="rounded-lg bg-dark-700 p-2 text-slate-300 hover:text-white hover:bg-dark-600 transition-colors"
                          title="Edit Product"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product._id, product.name)}
                          className="rounded-lg bg-dark-700 p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <p className="text-xs text-slate-400">
            View all placed orders and manage shipment progression
          </p>

          <div className="rounded-3xl border border-dark-700 bg-dark-800 overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-dark-900 text-slate-400 border-b border-dark-700 uppercase font-semibold">
                  <tr>
                    <th className="py-3 px-4">Order ID</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Items Count</th>
                    <th className="py-3 px-4">Total Amount</th>
                    <th className="py-3 px-4">Order Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-700/60 text-slate-300">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-dark-700/30 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-white">
                        {order.orderNumber}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-white">{order.shippingAddress.fullName}</p>
                        <p className="text-slate-400 text-[11px]">{order.shippingAddress.email}</p>
                      </td>
                      <td className="py-3 px-4 text-slate-400">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4 font-medium">{order.orderItems.length} items</td>
                      <td className="py-3 px-4 font-bold text-emerald-400">
                        ${order.totalPrice.toFixed(2)}
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={order.orderStatus}
                          onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                          className="rounded-lg border border-dark-600 bg-dark-900 px-2.5 py-1 text-xs font-semibold text-white focus:border-emerald-500 focus:outline-none"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <p className="text-xs text-slate-400">View registered platform users</p>

          <div className="rounded-3xl border border-dark-700 bg-dark-800 overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-dark-900 text-slate-400 border-b border-dark-700 uppercase font-semibold">
                  <tr>
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">Email Address</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Phone</th>
                    <th className="py-3 px-4">Registered Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-700/60 text-slate-300">
                  {users.map((u) => (
                    <tr key={u._id} className="hover:bg-dark-700/30 transition-colors">
                      <td className="py-3 px-4 font-semibold text-white">{u.name}</td>
                      <td className="py-3 px-4 text-slate-400">{u.email}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            u.role === 'admin'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-dark-900 text-slate-400 border border-dark-700'
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-400">{u.phone || 'N/A'}</td>
                      <td className="py-3 px-4 text-slate-400">
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-xl rounded-3xl border border-dark-700 bg-dark-800 p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-dark-700 pb-3">
              <h3 className="text-base font-bold text-white">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button
                onClick={() => setProductModalOpen(false)}
                className="text-slate-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Wireless Pro Headset"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="99.99"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    placeholder="15"
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                    className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Category *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Audio, Peripherals, Wearables"
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Brand Name</label>
                  <input
                    type="text"
                    placeholder="e.g. AlphaTech"
                    value={productForm.brand}
                    onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                    className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Image URL *</label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={productForm.image}
                  onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Provide product features, specs, and details..."
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2 text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isFeatured"
                  checked={productForm.isFeatured}
                  onChange={(e) => setProductForm({ ...productForm, isFeatured: e.target.checked })}
                  className="h-4 w-4 rounded border-dark-600 bg-dark-900 text-emerald-500 accent-emerald-500"
                />
                <label htmlFor="isFeatured" className="text-slate-300 font-semibold cursor-pointer">
                  Feature this product on homepage showcase
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-dark-700">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="rounded-xl border border-dark-600 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-dark-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-500 px-5 py-2 text-xs font-bold text-dark-900 hover:bg-emerald-400 shadow-md"
                >
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
