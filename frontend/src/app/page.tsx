'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Headphones,
  Keyboard,
  Watch,
  Monitor,
  Cpu,
  Sparkles,
  Zap,
  TrendingUp,
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { Product } from '../lib/types';
import { api } from '../lib/api';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHomeData() {
      try {
        const [featuredRes, allRes, catRes] = await Promise.all([
          api.getProducts({ featured: true }),
          api.getProducts({ sort: 'newest' }),
          api.getCategories(),
        ]);

        if (featuredRes.success && featuredRes.data) {
          setFeaturedProducts(featuredRes.data.slice(0, 4));
        }

        if (allRes.success && allRes.data) {
          setNewArrivals(allRes.data.slice(0, 4));
        }

        if (catRes.success && catRes.data) {
          setCategories(catRes.data);
        }
      } catch (err) {
        console.error('Error fetching home page data:', err);
      } finally {
        setLoading(false);
      }
    }

    loadHomeData();
  }, []);

  const categoryIcons: Record<string, React.ReactNode> = {
    Audio: <Headphones className="h-6 w-6 text-emerald-400" />,
    Peripherals: <Keyboard className="h-6 w-6 text-emerald-400" />,
    Wearables: <Watch className="h-6 w-6 text-emerald-400" />,
    Displays: <Monitor className="h-6 w-6 text-emerald-400" />,
    Accessories: <Cpu className="h-6 w-6 text-emerald-400" />,
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-dark-700 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900 py-20 lg:py-28">
        {/* Glow ambient backgrounds */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute -top-10 right-10 w-[350px] h-[350px] bg-emerald-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            <span>CodeAlpha Full Stack Development Project</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            Next-Gen Tech Essentials Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-200">Peak Performance</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Discover precision audio, mechanical peripherals, high-refresh studio monitors, and smart wearables. Built with modern full-stack architecture and instant checkout.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/products"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 py-3.5 text-sm font-bold text-dark-900 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 hover:scale-[1.02] transition-all"
            >
              <span>Shop Collection</span>
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </Link>
            <Link
              href="#categories"
              className="w-full sm:w-auto flex items-center justify-center rounded-xl border border-dark-600 bg-dark-800/90 px-8 py-3.5 text-sm font-semibold text-white hover:bg-dark-700 hover:border-slate-500 transition-all"
            >
              Browse Categories
            </Link>
          </div>

          {/* Quick Stats Grid */}
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4 max-w-3xl mx-auto pt-8 border-t border-dark-700/60">
            <div>
              <p className="text-2xl font-bold text-white">100%</p>
              <p className="text-xs text-slate-400">Authentic Tech</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-400">COD</p>
              <p className="text-xs text-slate-400">Cash on Delivery Demo</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">&lt; 24h</p>
              <p className="text-xs text-slate-400">Fast Order Processing</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">4.8 / 5</p>
              <p className="text-xs text-slate-400">Customer Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Showcase */}
      <section id="categories" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <Zap className="h-4 w-4" />
              <span>Curated Selection</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">Shop by Category</h2>
          </div>
          <Link
            href="/products"
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
          >
            <span>View all products</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products?category=${encodeURIComponent(category)}`}
              className="group flex flex-col items-center text-center p-6 rounded-2xl border border-dark-700 bg-dark-800/80 hover:border-emerald-500/50 hover:bg-dark-800 transition-all duration-200 hover:-translate-y-1 shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-dark-900 border border-dark-700 group-hover:border-emerald-500/40 group-hover:bg-emerald-500/10 transition-colors mb-3">
                {categoryIcons[category] || <Cpu className="h-6 w-6 text-emerald-400" />}
              </div>
              <h3 className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors">
                {category}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">Explore items</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <Sparkles className="h-4 w-4" />
              <span>Handpicked</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">Featured Products</h2>
          </div>
          <Link
            href="/products?featured=true"
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
          >
            <span>Browse featured</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-2xl border border-dark-700 bg-dark-800 p-4 animate-pulse">
                <div className="w-full aspect-square bg-dark-700 rounded-xl mb-4" />
                <div className="h-4 bg-dark-700 rounded w-3/4 mb-2" />
                <div className="h-3 bg-dark-700 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Promotional Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950 via-dark-800 to-dark-900 p-8 sm:p-12 shadow-2xl">
          <div className="relative z-10 max-w-2xl">
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/30">
              Limited Time Internship Special
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Upgrade Your Developer Desk Setup Today
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Experience the tactile response of mechanical switches, immerse in noise-cancelling audio, and boost productivity with 4K color-accurate displays.
            </p>
            <div className="mt-6">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-dark-900 hover:bg-emerald-400 shadow-md transition-all"
              >
                <span>Explore Store</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <TrendingUp className="h-4 w-4" />
              <span>Fresh Additions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">New Arrivals</h2>
          </div>
          <Link
            href="/products?sort=newest"
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
          >
            <span>See newest drops</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-2xl border border-dark-700 bg-dark-800 p-4 animate-pulse">
                <div className="w-full aspect-square bg-dark-700 rounded-xl mb-4" />
                <div className="h-4 bg-dark-700 rounded w-3/4 mb-2" />
                <div className="h-3 bg-dark-700 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
