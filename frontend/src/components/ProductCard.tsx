'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Star, Check, ArrowRight } from 'lucide-react';
import { Product } from '../lib/types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const isOutOfStock = product.stock <= 0;

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-dark-700 bg-dark-800/90 p-4 transition-all duration-300 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-950/20">
      <div>
        {/* Image Container with Badges */}
        <Link href={`/products/${product._id}`} className="relative block overflow-hidden rounded-xl bg-dark-900 aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {/* Category Pill */}
          <span className="absolute top-3 left-3 rounded-full bg-dark-900/80 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-emerald-400 border border-dark-600">
            {product.category}
          </span>

          {/* Stock Status Pill */}
          <span
            className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-[11px] font-semibold border ${
              isOutOfStock
                ? 'bg-red-950/80 text-red-400 border-red-800/50'
                : 'bg-emerald-950/80 text-emerald-300 border-emerald-800/50'
            }`}
          >
            {isOutOfStock ? 'Out of Stock' : 'In Stock'}
          </span>
        </Link>

        {/* Content Info */}
        <div className="mt-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{product.brand || 'AlphaTech'}</span>
            <div className="flex items-center gap-1 text-amber-400">
              <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
              <span className="font-semibold text-slate-300">{product.rating.toFixed(1)}</span>
              <span className="text-[11px] text-slate-500">({product.numReviews})</span>
            </div>
          </div>

          <Link href={`/products/${product._id}`}>
            <h3 className="text-sm font-semibold text-white line-clamp-1 group-hover:text-emerald-400 transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>
      </div>

      {/* Footer: Price & Action Buttons */}
      <div className="mt-5 pt-3 border-t border-dark-700/60 flex items-center justify-between gap-2">
        <div>
          <span className="text-xs text-slate-400 block -mb-0.5">Price</span>
          <span className="text-lg font-bold text-white tracking-tight">
            ${product.price.toFixed(2)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/products/${product._id}`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-dark-600 bg-dark-700 text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
            title="View Details"
          >
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
              isOutOfStock
                ? 'cursor-not-allowed bg-dark-700 text-slate-500'
                : added
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-500 text-dark-900 hover:bg-emerald-400 active:scale-95 shadow-md shadow-emerald-500/10'
            }`}
          >
            {added ? (
              <>
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingCart className="h-3.5 w-3.5" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
