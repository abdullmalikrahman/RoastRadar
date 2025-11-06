"use client";

import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart, getCartTotal, getCartCount } = useCart();
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const subtotal = getCartTotal();
  const tax = subtotal * 0.1;
  const total = subtotal + tax;
  const itemCount = getCartCount();

  return (
    <main className="min-h-screen bg-background-light py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-text-light mb-3 font-serif">Shopping Cart</h1>
          <p className="text-lg text-text-light/70">
            {itemCount > 0 ? `You have ${itemCount} item${itemCount > 1 ? 's' : ''} in your cart` : 'Your cart is empty'}
          </p>
        </div>

        {items.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-xl p-16 shadow-md text-center">
            <span className="material-symbols-outlined text-9xl text-text-light/20 mb-6 block">shopping_cart</span>
            <h2 className="text-3xl font-bold text-text-light mb-4">Your cart is empty</h2>
            <p className="text-text-light/70 mb-8 text-lg">
              Looks like you haven't added anything to your cart yet
            </p>
            <Link href="/menu">
              <button className="px-8 py-4 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-bold text-lg shadow-md hover:shadow-lg hover:scale-105 transform duration-300">
                Browse Menu
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {/* Clear Cart Button */}
              <div className="flex justify-end mb-4">
                <button
                  onClick={() => setShowClearConfirm(true)}
                  className="text-red-500 hover:text-red-600 font-semibold flex items-center gap-2 transition"
                >
                  <span className="material-symbols-outlined">delete_sweep</span>
                  Clear All
                </button>
              </div>

              {items.map((item, index) => (
                <div 
                  key={item.id} 
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
                  style={{
                    animation: `fadeInLeft 0.5s ease-out ${index * 0.1}s both`
                  }}
                >
                  <div className="flex items-center gap-6">
                    <img
                      alt={item.name}
                      className="h-28 w-28 rounded-lg object-cover shadow-sm hover:scale-105 transition-transform duration-300"
                      src={item.image}
                    />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-text-light mb-2">{item.name}</h3>
                      <p className="text-sm text-text-light/70 mb-3">
                        {item.description || item.category}
                      </p>
                      <p className="text-2xl font-bold text-primary">Rp {item.price.toLocaleString('id-ID')}</p>
                    </div>
                    <div className="flex flex-col items-end gap-4">
                      <div className="flex items-center gap-3 bg-background-light rounded-lg p-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-md bg-white text-primary hover:bg-primary hover:text-white transition font-bold shadow-sm hover:scale-110 active:scale-95 flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-lg">remove</span>
                        </button>
                        <span className="w-12 text-center font-bold text-lg">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-md bg-white text-primary hover:bg-primary hover:text-white transition font-bold shadow-sm hover:scale-110 active:scale-95 flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-lg">add</span>
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-600 transition hover:scale-110 active:scale-95"
                      >
                        <span className="material-symbols-outlined text-2xl">delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Continue Shopping */}
              <Link href="/menu" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold mt-6 hover:translate-x-2 transition-transform">
                <span className="material-symbols-outlined">arrow_back</span>
                Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl p-6 shadow-lg sticky top-24">
                <h3 className="text-2xl font-bold text-text-light mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">receipt_long</span>
                  Order Summary
                </h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-text-light/70">Subtotal ({itemCount} items)</span>
                    <span className="font-semibold text-text-light">Rp {subtotal.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-light/70">Tax (10%)</span>
                    <span className="font-semibold text-text-light">Rp {tax.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-light/70">Delivery Fee</span>
                    <span className="font-semibold text-green-600">FREE</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-text-light">Total</span>
                    <span className="text-3xl font-bold text-primary">Rp {total.toLocaleString('id-ID')}</span>
                  </div>
                </div>

                <Link href="/order-confirmation">
                  <button className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition shadow-md hover:shadow-lg mb-3 flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transform">
                    <span className="material-symbols-outlined">check_circle</span>
                    Proceed to Checkout
                  </button>
                </Link>
                
                <p className="text-xs text-text-light/60 text-center">
                  Secure checkout powered by Kafé
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Clear Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-8 max-w-md w-full shadow-2xl animate-scale-in">
            <span className="material-symbols-outlined text-6xl text-red-500 mb-4 block text-center">warning</span>
            <h3 className="text-2xl font-bold text-text-light mb-4 text-center">Clear Cart?</h3>
            <p className="text-text-light/70 mb-8 text-center">
              Are you sure you want to remove all items from your cart? This action cannot be undone.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 px-6 py-3 bg-gray-200 text-text-light rounded-lg hover:bg-gray-300 transition font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  clearCart();
                  setShowClearConfirm(false);
                }}
                className="flex-1 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition font-semibold"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </main>
  );
}
