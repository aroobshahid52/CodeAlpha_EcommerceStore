'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  Truck,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  Lock,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../lib/api';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, itemsPrice, shippingPrice, totalPrice, clearCart } = useCart();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Pakistan',
  });

  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Autofill if user is logged in
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.name || prev.fullName,
        email: user.email || prev.email,
        phone: user.phone || prev.phone,
        address: user.address?.street || prev.address,
        city: user.address?.city || prev.city,
        postalCode: user.address?.postalCode || prev.postalCode,
        country: user.address?.country || 'Pakistan',
      }));
    }
  }, [user]);

  // If cart is empty, redirect to cart page
  useEffect(() => {
    if (cart.length === 0) {
      router.push('/cart');
    }
  }, [cart, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Require user login for ordering
    if (!user) {
      setError('Please sign in or create an account to complete your checkout');
      return;
    }

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.address ||
      !formData.city ||
      !formData.postalCode
    ) {
      setError('Please fill out all required shipping fields');
      return;
    }

    setLoading(true);

    try {
      const orderPayload = {
        orderItems: cart.map((item) => ({
          product: item.product,
          name: item.name,
          image: item.image,
          price: item.price,
          qty: item.qty,
        })),
        shippingAddress: formData,
        paymentMethod,
        itemsPrice,
        shippingPrice,
        taxPrice: 0,
        totalPrice,
      };

      const res = await api.createOrder(orderPayload);

      if (res.success && res.data) {
        clearCart();
        router.push(`/order-success/${res.data._id}`);
      } else {
        setError(res.message || 'Failed to place order. Please try again.');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during order submission.');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return null;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Back button */}
      <div className="flex items-center justify-between border-b border-dark-700/80 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Checkout</h1>
          <p className="text-sm text-slate-400 mt-1">Provide delivery address and confirm your order</p>
        </div>
        <Link
          href="/cart"
          className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Cart</span>
        </Link>
      </div>

      {/* Guest Notice if not logged in */}
      {!user && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Lock className="h-5 w-5 text-amber-400 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-white">Account required for order tracking</p>
              <p className="text-xs text-amber-300/80">Please sign in or create an account to place this order.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/login?redirect=/checkout"
              className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-dark-900 hover:bg-amber-400 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register?redirect=/checkout"
              className="rounded-xl border border-amber-500/40 bg-dark-800 px-4 py-2 text-xs font-semibold text-white hover:bg-dark-700"
            >
              Register
            </Link>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-950/40 p-4 flex items-center gap-3 text-xs text-red-300">
          <AlertCircle className="h-5 w-5 text-red-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Shipping Form & Payment Selection */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Address Box */}
          <div className="rounded-3xl border border-dark-700 bg-dark-800 p-6 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Truck className="h-5 w-5 text-emerald-400" />
              <span>1. Shipping Information</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1.5">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="e.g. John Doe"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1.5">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="e.g. john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1.5">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="e.g. +92 300 1234567"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1.5">City *</label>
                <input
                  type="text"
                  name="city"
                  required
                  placeholder="e.g. Lahore / Islamabad / Karachi"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-300 mb-1.5">Street Address *</label>
                <input
                  type="text"
                  name="address"
                  required
                  placeholder="e.g. Apartment, suite, unit, building, floor, street"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1.5">Postal Code *</label>
                <input
                  type="text"
                  name="postalCode"
                  required
                  placeholder="e.g. 54000"
                  value={formData.postalCode}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1.5">Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-dark-600 bg-dark-900 px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Box */}
          <div className="rounded-3xl border border-dark-700 bg-dark-800 p-6 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-emerald-400" />
              <span>2. Payment Option</span>
            </h2>

            <div className="space-y-3">
              <label
                className={`flex items-start justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'Cash on Delivery'
                    ? 'border-emerald-500 bg-emerald-950/20 shadow-md'
                    : 'border-dark-700 bg-dark-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    value="Cash on Delivery"
                    checked={paymentMethod === 'Cash on Delivery'}
                    onChange={() => setPaymentMethod('Cash on Delivery')}
                    className="h-4 w-4 text-emerald-500 accent-emerald-500"
                  />
                  <div>
                    <span className="text-sm font-bold text-white block">Cash on Delivery (Demo Mode)</span>
                    <span className="text-xs text-slate-400">
                      Pay cash upon doorstep delivery. Safe & hassle-free demo checkout.
                    </span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-emerald-400">Supported</span>
              </label>
            </div>
          </div>
        </div>

        {/* Order Review & Submit */}
        <div className="lg:col-span-1 space-y-6">
          <div className="rounded-3xl border border-dark-700 bg-dark-800 p-6 space-y-6 sticky top-24">
            <h2 className="text-lg font-bold text-white">Review Items ({cart.length})</h2>

            <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
              {cart.map((item) => (
                <div key={item.product} className="flex items-center gap-3 text-xs">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-12 w-12 rounded-lg object-cover bg-dark-900 border border-dark-700 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-white truncate">{item.name}</p>
                    <p className="text-slate-400">
                      {item.qty} × ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <span className="font-bold text-white">
                    ${(item.qty * item.price).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-dark-700 pt-4 space-y-2 text-xs text-slate-300">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold text-white">${itemsPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Fee</span>
                <span className="font-semibold text-white">
                  {shippingPrice === 0 ? (
                    <span className="text-emerald-400">FREE</span>
                  ) : (
                    `$${shippingPrice.toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="border-t border-dark-700 pt-3 flex justify-between text-sm font-bold text-white">
                <span>Total Due</span>
                <span className="text-lg text-emerald-400">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 text-sm font-bold text-dark-900 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 transition-all disabled:opacity-50"
            >
              {loading ? (
                <span>Placing Your Order...</span>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Place Order - ${totalPrice.toFixed(2)}</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>Encrypted order processing in MongoDB</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
