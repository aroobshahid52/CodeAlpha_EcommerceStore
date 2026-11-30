'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User,
  Package,
  Clock,
  MapPin,
  LogOut,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Save,
  ShoppingBag,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Order } from '../../lib/types';
import { api } from '../../lib/api';

export default function UserDashboardPage() {
  const router = useRouter();
  const { user, logout, updateUser, loading: authLoading, isAdmin } = useAuth();

  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>('orders');

  // Profile edit states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('Pakistan');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);

  // Selected order modal for details
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login?redirect=/dashboard');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setPhone(user.phone || '');
      setStreet(user.address?.street || '');
      setCity(user.address?.city || '');
      setPostalCode(user.address?.postalCode || '');
      setCountry(user.address?.country || 'Pakistan');

      // Fetch user's orders
      api.getMyOrders().then((res) => {
        if (res.success && res.data) {
          setOrders(res.data);
        }
        setOrdersLoading(false);
      });
    }
  }, [user]);

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);
    setSaveError('');

    try {
      const res = await api.updateProfile({
        name,
        phone,
        address: { street, city, postalCode, country },
      });

      if (res.success && res.data) {
        updateUser(res.data);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        setSaveError(res.message || 'Failed to update profile');
      }
    } catch (err: any) {
      setSaveError(err.message || 'Network error updating profile');
    } finally {
      setSaving(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Delivered':
        return (
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-400 border border-emerald-500/30">
            Delivered
          </span>
        );
      case 'Shipped':
        return (
          <span className="rounded-full bg-blue-500/10 px-2.5 py-1 text-[11px] font-semibold text-blue-400 border border-blue-500/30">
            Shipped
          </span>
        );
      case 'Processing':
        return (
          <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-400 border border-amber-500/30">
            Processing
          </span>
        );
      case 'Cancelled':
        return (
          <span className="rounded-full bg-red-500/10 px-2.5 py-1 text-[11px] font-semibold text-red-400 border border-red-500/30">
            Cancelled
          </span>
        );
      default:
        return (
          <span className="rounded-full bg-purple-500/10 px-2.5 py-1 text-[11px] font-semibold text-purple-400 border border-purple-500/30">
            Pending
          </span>
        );
    }
  };

  if (authLoading || !user) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center text-slate-400">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl border border-dark-700 bg-gradient-to-r from-dark-800 via-dark-800 to-dark-900 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 font-bold text-2xl uppercase border border-emerald-500/30">
            {user.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-white">{user.name}</h1>
              {isAdmin && (
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/40">
                  Admin Access
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400">{user.email}</p>
            <p className="text-[11px] text-slate-500 mt-1">
              Member since {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '2024'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isAdmin && (
            <Link
              href="/admin"
              className="flex items-center gap-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 text-xs font-bold text-emerald-400 hover:bg-emerald-500/20 transition-colors"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Admin Dashboard</span>
            </Link>
          )}
          <button
            onClick={logout}
            className="flex items-center gap-1.5 rounded-xl border border-dark-600 bg-dark-700/80 px-4 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-3 border-b border-dark-700/80 pb-3">
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeTab === 'orders'
              ? 'bg-emerald-500 text-dark-900 shadow-md shadow-emerald-500/20'
              : 'bg-dark-800 text-slate-300 hover:text-white'
          }`}
        >
          <Package className="h-4 w-4" />
          <span>My Orders ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeTab === 'profile'
              ? 'bg-emerald-500 text-dark-900 shadow-md shadow-emerald-500/20'
              : 'bg-dark-800 text-slate-300 hover:text-white'
          }`}
        >
          <User className="h-4 w-4" />
          <span>Profile Settings</span>
        </button>
      </div>

      {/* Orders Tab Content */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {ordersLoading ? (
            <div className="p-8 text-center text-slate-400">Loading your orders...</div>
          ) : orders.length === 0 ? (
            <div className="rounded-3xl border border-dark-700 bg-dark-800/80 p-12 text-center max-w-lg mx-auto space-y-4">
              <ShoppingBag className="h-12 w-12 text-slate-500 mx-auto" />
              <h3 className="text-lg font-bold text-white">No Orders Placed Yet</h3>
              <p className="text-xs text-slate-400">
                You haven't made any purchases yet. Explore our catalog and place your first demo order.
              </p>
              <Link
                href="/products"
                className="inline-flex rounded-xl bg-emerald-500 px-6 py-2.5 text-xs font-bold text-dark-900 hover:bg-emerald-400 transition-colors"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="rounded-3xl border border-dark-700 bg-dark-800 overflow-hidden shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-dark-900/80 text-slate-400 border-b border-dark-700 uppercase font-semibold">
                    <tr>
                      <th className="py-3.5 px-4">Order Reference</th>
                      <th className="py-3.5 px-4">Date</th>
                      <th className="py-3.5 px-4">Items</th>
                      <th className="py-3.5 px-4">Total Amount</th>
                      <th className="py-3.5 px-4">Payment</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-700/60 text-slate-300">
                    {orders.map((order) => (
                      <tr key={order._id} className="hover:bg-dark-700/40 transition-colors">
                        <td className="py-3.5 px-4 font-mono font-bold text-white">
                          {order.orderNumber}
                        </td>
                        <td className="py-3.5 px-4 text-slate-400">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="font-semibold text-white">
                            {order.orderItems.length} {order.orderItems.length === 1 ? 'item' : 'items'}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-bold text-emerald-400">
                          ${order.totalPrice.toFixed(2)}
                        </td>
                        <td className="py-3.5 px-4 text-slate-400">
                          {order.paymentMethod}
                        </td>
                        <td className="py-3.5 px-4">
                          {getStatusBadge(order.orderStatus)}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="rounded-lg bg-dark-700 px-3 py-1.5 text-[11px] font-semibold text-slate-200 hover:text-white hover:bg-dark-600 transition-colors"
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Profile Tab Content */}
      {activeTab === 'profile' && (
        <div className="max-w-2xl rounded-3xl border border-dark-700 bg-dark-800 p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-white">Personal Information & Address</h2>
            <p className="text-xs text-slate-400 mt-1">
              Keep your contact and shipping information current for faster checkouts
            </p>
          </div>

          {saveSuccess && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3 text-xs text-emerald-300">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Profile updated successfully!</span>
            </div>
          )}

          {saveError && (
            <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-950/30 p-3 text-xs text-red-300">
              <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
              <span>{saveError}</span>
            </div>
          )}

          <form onSubmit={handleProfileSave} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  placeholder="+92 300 1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-300 mb-1.5">Default Delivery Street</label>
                <input
                  type="text"
                  placeholder="Street address, building, suite"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1.5">City</label>
                <input
                  type="text"
                  placeholder="Lahore / Islamabad"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1.5">Postal Code</label>
                <input
                  type="text"
                  placeholder="54000"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-xs font-bold text-dark-900 hover:bg-emerald-400 transition-colors disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? 'Saving...' : 'Save Profile Changes'}</span>
            </button>
          </form>
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-xl rounded-3xl border border-dark-700 bg-dark-800 p-6 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-dark-700 pb-4">
              <div>
                <h3 className="text-base font-bold text-white">
                  Order: {selectedOrder.orderNumber}
                </h3>
                <p className="text-xs text-slate-400">
                  Placed on {new Date(selectedOrder.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-slate-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            {/* Items */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Items ({selectedOrder.orderItems.length})
              </h4>
              <div className="divide-y divide-dark-700/60">
                {selectedOrder.orderItems.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between py-2 text-xs">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-10 w-10 rounded-lg object-cover bg-dark-900 border border-dark-700"
                      />
                      <div>
                        <p className="font-semibold text-white">{item.name}</p>
                        <p className="text-slate-400">
                          {item.qty} × ${item.price.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-white">${(item.qty * item.price).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery address */}
            <div className="rounded-2xl border border-dark-700 bg-dark-900/60 p-4 text-xs space-y-1">
              <p className="font-semibold text-white flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-emerald-400" />
                Shipping To:
              </p>
              <p className="text-slate-300 font-medium">{selectedOrder.shippingAddress.fullName}</p>
              <p className="text-slate-400">{selectedOrder.shippingAddress.address}</p>
              <p className="text-slate-400">
                {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.postalCode}
              </p>
              <p className="text-slate-400">{selectedOrder.shippingAddress.phone}</p>
            </div>

            {/* Pricing details */}
            <div className="border-t border-dark-700 pt-3 space-y-1.5 text-xs text-slate-400">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="text-white">${selectedOrder.itemsPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-white">${selectedOrder.shippingPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-sm text-white pt-2 border-t border-dark-700">
                <span>Total Amount</span>
                <span className="text-emerald-400">${selectedOrder.totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-xl bg-dark-700 px-5 py-2 text-xs font-semibold text-white hover:bg-dark-600 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
