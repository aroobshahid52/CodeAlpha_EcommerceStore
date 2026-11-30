'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, ShieldCheck, Truck, Clock, RefreshCw, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-dark-700 bg-dark-900 text-slate-400">
      {/* Top Value Badges Bar */}
      <div className="border-b border-dark-700/60 bg-dark-800/40">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Express Delivery</h4>
                <p className="text-xs text-slate-400">Fast doorstep shipping worldwide</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Authentic Warranty</h4>
                <p className="text-xs text-slate-400">100% verified genuine tech products</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <RefreshCw className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Hassle-Free Returns</h4>
                <p className="text-xs text-slate-400">30-day money-back guarantee policy</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">24/7 Priority Support</h4>
                <p className="text-xs text-slate-400">Always here to help with your orders</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-dark-900 font-bold">
                <ShoppingBag className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold text-white">
                CodeAlpha<span className="text-emerald-400">Store</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              Modern full-stack e-commerce experience built for the CodeAlpha Full Stack Development Internship. Premium tech gear with seamless checkout and order management.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h5 className="text-xs font-semibold uppercase tracking-wider text-white">Explore Gear</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/products" className="hover:text-emerald-400 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products?category=Audio" className="hover:text-emerald-400 transition-colors">
                  Audio & Headphones
                </Link>
              </li>
              <li>
                <Link href="/products?category=Peripherals" className="hover:text-emerald-400 transition-colors">
                  Mechanical Keyboards & Mice
                </Link>
              </li>
              <li>
                <Link href="/products?category=Wearables" className="hover:text-emerald-400 transition-colors">
                  Smartwatches & Wearables
                </Link>
              </li>
              <li>
                <Link href="/products?category=Displays" className="hover:text-emerald-400 transition-colors">
                  Studio Displays
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Portal */}
          <div className="space-y-3">
            <h5 className="text-xs font-semibold uppercase tracking-wider text-white">Account & Orders</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/cart" className="hover:text-emerald-400 transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-emerald-400 transition-colors">
                  Track My Orders
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-emerald-400 transition-colors">
                  User Sign In
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-emerald-400 transition-colors">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="space-y-3">
            <h5 className="text-xs font-semibold uppercase tracking-wider text-white">Newsletter</h5>
            <p className="text-xs text-slate-400">
              Subscribe to receive updates on new tech drops and exclusive promotional offers.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-dark-700 bg-dark-800 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-emerald-500 px-3 py-2 text-xs font-semibold text-dark-900 hover:bg-emerald-400 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-10 border-t border-dark-700/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} CodeAlpha_EcommerceStore. Built for CodeAlpha Full Stack Internship.</p>
          <div className="flex gap-4">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">COD Payment Demo</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
