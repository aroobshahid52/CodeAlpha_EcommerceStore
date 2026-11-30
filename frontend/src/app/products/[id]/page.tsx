'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  Check,
  ShoppingCart,
  Minus,
  Plus,
  ArrowLeft,
  Share2,
} from 'lucide-react';
import { Product } from '../../../lib/types';
import { api } from '../../../lib/api';
import { useCart } from '../../../context/CartContext';
import ProductCard from '../../../components/ProductCard';

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;

  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      try {
        const res = await api.getProductById(productId);
        if (res.success && res.data) {
          setProduct(res.data);
          if ((res as any).related) {
            setRelated((res as any).related);
          }
        }
      } catch (err) {
        console.error('Failed to load product details:', err);
      } finally {
        setLoading(false);
      }
    }

    if (productId) {
      loadProduct();
      setQuantity(1);
    }
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse">
          <div className="aspect-square bg-dark-800 rounded-3xl" />
          <div className="space-y-4">
            <div className="h-8 bg-dark-800 rounded-lg w-3/4" />
            <div className="h-6 bg-dark-800 rounded-lg w-1/4" />
            <div className="h-24 bg-dark-800 rounded-lg w-full" />
            <div className="h-12 bg-dark-800 rounded-lg w-1/3" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-white">Product Not Found</h2>
        <p className="mt-2 text-sm text-slate-400">
          The requested product does not exist or has been removed.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-bold text-dark-900 hover:bg-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Products</span>
        </Link>
      </div>
    );
  }

  const isOutOfStock = product.stock <= 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-16">
      {/* Back button and breadcrumb */}
      <div className="flex items-center justify-between text-xs text-slate-400">
        <Link
          href="/products"
          className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Catalog</span>
        </Link>
        <div className="flex items-center gap-2">
          <span>Home</span>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="text-white font-medium truncate max-w-[200px]">{product.name}</span>
        </div>
      </div>

      {/* Main Product Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        {/* Product Image Section */}
        <div className="relative overflow-hidden rounded-3xl border border-dark-700 bg-dark-800 p-4">
          <div className="aspect-square w-full overflow-hidden rounded-2xl bg-dark-900">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover object-center"
            />
          </div>

          <button
            onClick={handleShare}
            className="absolute top-8 right-8 flex h-10 w-10 items-center justify-center rounded-xl bg-dark-900/80 backdrop-blur-md text-slate-300 hover:text-emerald-400 border border-dark-700 hover:border-emerald-500/40 transition-colors"
            title="Share Product"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Share2 className="h-4 w-4" />}
          </button>
        </div>

        {/* Product Details Section */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            {/* Category and Stock Badges */}
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/30">
                {product.category}
              </span>
              <span className="text-xs text-slate-400">Brand: {product.brand || 'AlphaTech'}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
              {product.name}
            </h1>

            {/* Ratings and Reviews */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating)
                        ? 'fill-amber-400 stroke-amber-400'
                        : 'stroke-amber-400 text-transparent'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-white">{product.rating.toFixed(1)}</span>
              <span className="text-xs text-slate-400">({product.numReviews} customer reviews)</span>
            </div>

            {/* Price */}
            <div className="pt-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-xs text-slate-400 ml-2">Taxes included</span>
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed text-slate-300 pt-2 border-t border-dark-700/60">
              {product.description}
            </p>

            {/* Stock Availability */}
            <div className="flex items-center gap-2 pt-2">
              <div
                className={`h-2.5 w-2.5 rounded-full ${
                  isOutOfStock ? 'bg-red-500' : 'bg-emerald-400 animate-pulse'
                }`}
              />
              <span className="text-xs font-medium text-slate-300">
                {isOutOfStock
                  ? 'Currently Out of Stock'
                  : `In Stock (${product.stock} units available)`}
              </span>
            </div>
          </div>

          {/* Action Row: Quantity + Add to Cart */}
          <div className="space-y-4 pt-4 border-t border-dark-700/60">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              {/* Quantity Selector */}
              <div className="flex items-center justify-between rounded-xl border border-dark-700 bg-dark-800 px-4 py-2 w-full sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={quantity <= 1 || isOutOfStock}
                  className="text-slate-400 hover:text-white disabled:opacity-30"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-sm font-bold text-white">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.min(product.stock, prev + 1))}
                  disabled={quantity >= product.stock || isOutOfStock}
                  className="text-slate-400 hover:text-white disabled:opacity-30"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`flex-1 flex items-center justify-center gap-2 rounded-xl py-3 px-6 text-sm font-bold transition-all shadow-lg ${
                  isOutOfStock
                    ? 'cursor-not-allowed bg-dark-700 text-slate-500'
                    : added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-500 text-dark-900 hover:bg-emerald-400 active:scale-[0.99] shadow-emerald-500/20'
                }`}
              >
                {added ? (
                  <>
                    <Check className="h-5 w-5 stroke-[2.5]" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5" />
                    <span>Add to Cart - ${(product.price * quantity).toFixed(2)}</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick checkout link */}
            <Link
              href="/cart"
              className="block text-center text-xs font-semibold text-emerald-400 hover:text-emerald-300 py-1"
            >
              View Cart & Complete Checkout →
            </Link>
          </div>

          {/* Guarantees Box */}
          <div className="grid grid-cols-3 gap-3 rounded-2xl border border-dark-700 bg-dark-800/60 p-3.5 text-center text-xs text-slate-400">
            <div className="flex flex-col items-center gap-1">
              <Truck className="h-4 w-4 text-emerald-400" />
              <span>Fast Shipping</span>
            </div>
            <div className="flex flex-col items-center gap-1 border-x border-dark-700">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>2-Year Warranty</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <RotateCcw className="h-4 w-4 text-emerald-400" />
              <span>30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="space-y-6 pt-12 border-t border-dark-700">
          <h2 className="text-2xl font-bold text-white">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
