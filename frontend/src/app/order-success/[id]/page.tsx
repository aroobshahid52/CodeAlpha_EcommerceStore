'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  CheckCircle2,
  Package,
  ArrowRight,
  Clock,
  MapPin,
  CreditCard,
  ShoppingBag,
} from 'lucide-react';
import { Order } from '../../../lib/types';
import { api } from '../../../lib/api';

export default function OrderSuccessPage() {
  const params = useParams();
  const orderId = params.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      if (!orderId) return;
      try {
        const res = await api.getOrderById(orderId);
        if (res.success && res.data) {
          setOrder(res.data);
        }
      } catch (err) {
        console.error('Failed to load order', err);
      } finally {
        setLoading(false);
      }
    }

    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-slate-400">
        Loading confirmation...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      {/* Success Banner */}
      <div className="rounded-3xl border border-emerald-500/30 bg-emerald-950/20 p-8 sm:p-10 text-center space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-dark-900 shadow-xl shadow-emerald-500/30">
          <CheckCircle2 className="h-10 w-10 stroke-[2.5]" />
        </div>
        <h1 className="text-3xl font-extrabold text-white">Order Confirmed!</h1>
        <p className="text-sm text-slate-300 max-w-md mx-auto">
          Thank you for your purchase. We have received your order and our fulfillment team is preparing it for shipment.
        </p>

        {order && (
          <div className="inline-block rounded-xl border border-emerald-500/40 bg-dark-900/80 px-4 py-2 text-xs font-mono font-bold text-emerald-400">
            Order Reference: {order.orderNumber}
          </div>
        )}
      </div>

      {order && (
        <div className="rounded-3xl border border-dark-700 bg-dark-800 p-6 sm:p-8 space-y-6">
          {/* Order Details Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-dark-700/80 pb-4 gap-2 text-xs">
            <div>
              <span className="text-slate-400">Date: </span>
              <span className="font-semibold text-white">
                {new Date(order.createdAt).toLocaleDateString()}
              </span>
            </div>
            <div>
              <span className="text-slate-400">Payment: </span>
              <span className="font-semibold text-emerald-400">{order.paymentMethod}</span>
            </div>
            <div>
              <span className="text-slate-400">Status: </span>
              <span className="font-semibold text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/20">
                {order.orderStatus}
              </span>
            </div>
          </div>

          {/* Items List */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Ordered Items ({order.orderItems.length})
            </h3>
            <div className="divide-y divide-dark-700/60">
              {order.orderItems.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-3 text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 rounded-xl object-cover bg-dark-900 border border-dark-700"
                    />
                    <div>
                      <p className="font-semibold text-white line-clamp-1">{item.name}</p>
                      <p className="text-slate-400">Qty: {item.qty} × ${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <span className="font-bold text-white">${(item.qty * item.price).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Address Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-dark-700 bg-dark-900/60 p-4 text-xs">
            <div className="space-y-1">
              <span className="font-semibold text-white flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-emerald-400" />
                Shipping Destination:
              </span>
              <p className="text-slate-300 font-medium">{order.shippingAddress.fullName}</p>
              <p className="text-slate-400">{order.shippingAddress.address}</p>
              <p className="text-slate-400">
                {order.shippingAddress.city}, {order.shippingAddress.postalCode}
              </p>
              <p className="text-slate-400">{order.shippingAddress.phone}</p>
            </div>

            <div className="space-y-1 sm:text-right flex flex-col justify-end">
              <div className="space-y-1 text-slate-400">
                <p>Items Subtotal: ${order.itemsPrice.toFixed(2)}</p>
                <p>Shipping: ${order.shippingPrice.toFixed(2)}</p>
                <p className="text-sm font-bold text-white pt-2 border-t border-dark-700">
                  Total Paid on Delivery: <span className="text-emerald-400">${order.totalPrice.toFixed(2)}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/dashboard"
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-xs font-bold text-dark-900 hover:bg-emerald-400 transition-colors"
            >
              <Package className="h-4 w-4" />
              <span>Track in My Dashboard</span>
            </Link>
            <Link
              href="/products"
              className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-dark-600 bg-dark-700 py-3 text-xs font-semibold text-white hover:bg-dark-600 transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
