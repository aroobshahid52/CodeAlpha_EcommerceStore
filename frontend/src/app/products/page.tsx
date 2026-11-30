'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, Filter, SlidersHorizontal, RefreshCw, AlertCircle } from 'lucide-react';
import ProductCard from '../../components/ProductCard';
import { Product } from '../../lib/types';
import { api } from '../../lib/api';

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialKeyword = searchParams.get('keyword') || '';
  const initialCategory = searchParams.get('category') || 'All';
  const initialSort = searchParams.get('sort') || 'newest';

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [keyword, setKeyword] = useState(initialKeyword);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortOption, setSortOption] = useState(initialSort);

  // Sync state if URL searchParams change
  useEffect(() => {
    setKeyword(searchParams.get('keyword') || '');
    setSelectedCategory(searchParams.get('category') || 'All');
    setSortOption(searchParams.get('sort') || 'newest');
  }, [searchParams]);

  // Fetch categories on mount
  useEffect(() => {
    async function fetchCategories() {
      const res = await api.getCategories();
      if (res.success && res.data) {
        setCategories(['All', ...res.data]);
      }
    }
    fetchCategories();
  }, []);

  // Fetch products whenever filters change
  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const res = await api.getProducts({
          keyword: keyword || undefined,
          category: selectedCategory !== 'All' ? selectedCategory : undefined,
          sort: sortOption,
        });

        if (res.success && res.data) {
          setProducts(res.data);
        } else {
          setProducts([]);
        }
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [keyword, selectedCategory, sortOption]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUrl(keyword, selectedCategory, sortOption);
  };

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    updateUrl(keyword, cat, sortOption);
  };

  const handleSortChange = (sort: string) => {
    setSortOption(sort);
    updateUrl(keyword, selectedCategory, sort);
  };

  const resetFilters = () => {
    setKeyword('');
    setSelectedCategory('All');
    setSortOption('newest');
    router.push('/products');
  };

  const updateUrl = (kw: string, cat: string, sort: string) => {
    const params = new URLSearchParams();
    if (kw) params.set('keyword', kw);
    if (cat && cat !== 'All') params.set('category', cat);
    if (sort && sort !== 'newest') params.set('sort', sort);
    const qs = params.toString();
    router.push(`/products${qs ? `?${qs}` : ''}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header and Title */}
      <div className="border-b border-dark-700/80 pb-6">
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Explore Products
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Showing {products.length} {products.length === 1 ? 'result' : 'results'} in our catalog
        </p>
      </div>

      {/* Control Bar: Search & Filter Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search Input Form */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, brand, or feature..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full rounded-xl border border-dark-700 bg-dark-800 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none"
          />
        </form>

        {/* Sort and Reset Options */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-slate-400" />
            <span className="text-xs text-slate-400 font-medium">Sort by:</span>
            <select
              value={sortOption}
              onChange={(e) => handleSortChange(e.target.value)}
              className="rounded-xl border border-dark-700 bg-dark-800 px-3 py-2 text-xs font-medium text-white focus:border-emerald-500 focus:outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Customer Rated</option>
            </select>
          </div>

          {(keyword || selectedCategory !== 'All' || sortOption !== 'newest') && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1.5 rounded-xl border border-dark-700 bg-dark-800 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <Filter className="h-4 w-4 text-emerald-400 shrink-0 mr-1" />
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-emerald-500 text-dark-900 font-bold shadow-md shadow-emerald-500/20'
                  : 'bg-dark-800 text-slate-300 border border-dark-700 hover:border-slate-500 hover:text-white'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="rounded-2xl border border-dark-700 bg-dark-800 p-4 animate-pulse">
              <div className="w-full aspect-square bg-dark-700 rounded-xl mb-4" />
              <div className="h-4 bg-dark-700 rounded w-3/4 mb-2" />
              <div className="h-3 bg-dark-700 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dark-700 bg-dark-800/60 p-12 text-center max-w-xl mx-auto my-12">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-dark-700 text-slate-400 mx-auto mb-4">
            <AlertCircle className="h-7 w-7 text-emerald-400" />
          </div>
          <h3 className="text-lg font-bold text-white">No products found</h3>
          <p className="mt-2 text-xs text-slate-400">
            We couldn't find any items matching your selected search or filter criteria. Try searching for something else or reset filters.
          </p>
          <button
            onClick={resetFilters}
            className="mt-6 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-bold text-dark-900 hover:bg-emerald-400 transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-slate-400">
          Loading catalog...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
