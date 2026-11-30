'use client';

import React from 'react';
import Link from 'next/link';
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  ArrowLeft,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, itemsPrice, shippingPrice, totalPrice } =
    useCart();

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-dark-800 text-slate-500 border border-dark-700 mb-6">
          <ShoppingBag className="h-10 w-10 text-emerald-400/60" />
        </div>
        <h2 className="text-2xl font-extrabold text-white">Your Cart is Empty</h2>
        <p className="mt-2 text-sm text-slate-400 max-w-sm mx-auto">
          Explore our collection of mechanical keyboards, wireless audio, and developer gear to fill it up.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-dark-900 hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20"
        >
          <span>Start Shopping</span>
          <ArrowRight className="h-4 w-4 stroke-[2.5]" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Page Title & Back */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-dark-700/80 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Shopping Cart</h1>
          <p className="text-sm text-slate-400 mt-1">
            Review your selected items ({cart.length} unique {cart.length === 1 ? 'item' : 'items'})
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={clearCart}
            className="text-xs font-semibold text-slate-400 hover:text-red-400 transition-colors"
          >
            Clear Cart
          </button>
          <Link
            href="/products"
            className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>

      {/* Main Grid: Cart items list + Order Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.product}
              className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-dark-700 bg-dark-800 p-4 transition-all hover:border-dark-600"
            >
              {/* Product Image & Title */}
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <Link
                  href={`/products/${item.product}`}
                  className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-dark-900 border border-dark-700"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover object-center"
                  />
                </Link>
                <div className="space-y-1">
                  <Link
                    href={`/products/${item.product}`}
                    className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors line-clamp-1"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-slate-400">${item.price.toFixed(2)} each</p>
                  <p className="text-[11px] text-emerald-400 font-medium">In Stock</p>
                </div>
              </div>

              {/* Quantity Controls & Total & Remove */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 border-dark-700/60 pt-3 sm:pt-0">
                {/* Quantity Adjuster */}
                <div className="flex items-center rounded-xl border border-dark-700 bg-dark-900 px-3 py-1.5">
                  <button
                    onClick={() => updateQuantity(item.product, item.qty - 1)}
                    className="text-slate-400 hover:text-white"
                    title="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="mx-3 text-xs font-bold text-white">{item.qty}</span>
                  <button
                    onClick={() => updateQuantity(item.product, item.qty + 1)}
                    disabled={item.qty >= item.stock}
                    className="text-slate-400 hover:text-white disabled:opacity-30"
                    title="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Subtotal for this item */}
                <span className="text-sm font-bold text-white min-w-[70px] text-right">
                  ${(item.price * item.qty).toFixed(2)}
                </span>

                {/* Delete Button */}
                <button
                  onClick={() => removeFromCart(item.product)}
                  className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}

          {/* Shipping promotion */}
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/20 p-4 flex items-center gap-3 text-xs text-emerald-300">
            <Truck className="h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              {itemsPrice > 100 ? (
                <p className="font-semibold text-emerald-400">
                  🎉 You unlocked Free Express Shipping on this order!
                </p>
              ) : (
                <p>
                  Add <span className="font-bold">${(100 - itemsPrice).toFixed(2)}</span> more to qualify for Free Shipping!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Order Summary Card */}
        <div className="lg:col-span-1">
          <div className="rounded-3xl border border-dark-700 bg-dark-800 p-6 space-y-6 sticky top-24">
            <h2 className="text-lg font-bold text-white">Order Summary</h2>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-white">${itemsPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span className="font-semibold text-white">
                  {shippingPrice === 0 ? (
                    <span className="text-emerald-400 font-bold">FREE</span>
                  ) : (
                    `$${shippingPrice.toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax</span>
                <span className="font-semibold text-white">$0.00</span>
              </div>

              <div className="border-t border-dark-700 pt-3 flex justify-between text-sm font-bold text-white">
                <span>Order Total</span>
                <span className="text-lg text-emerald-400">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 text-sm font-bold text-dark-900 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 transition-all active:scale-[0.99]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </Link>

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>Cash on Delivery Demo Payment Available</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
