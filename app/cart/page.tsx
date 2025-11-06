"use client";

import Link from "next/link";

export default function CartPage() {
  return (
    <main className="min-h-screen bg-background-light py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-text-light mb-3 font-serif">Shopping Cart</h1>
          <p className="text-lg text-text-light/70">
            Review your items and proceed to checkout
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Cart Item 1 */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-6">
                <img
                  alt="Cappuccino"
                  className="h-28 w-28 rounded-lg object-cover shadow-sm"
                  src="https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=200&h=200&fit=crop"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-text-light mb-2">Cappuccino</h3>
                  <p className="text-sm text-text-light/70 mb-3">
                    Espresso with steamed milk and foam
                  </p>
                  <p className="text-2xl font-bold text-primary">Rp 25.000</p>
                </div>
                <div className="flex flex-col items-end gap-4">
                  <div className="flex items-center gap-3 bg-background-light rounded-lg p-1">
                    <button className="w-8 h-8 rounded-md bg-white text-primary hover:bg-primary hover:text-white transition font-bold shadow-sm">
                      -
                    </button>
                    <span className="w-12 text-center font-bold text-lg">2</span>
                    <button className="w-8 h-8 rounded-md bg-white text-primary hover:bg-primary hover:text-white transition font-bold shadow-sm">
                      +
                    </button>
                  </div>
                  <button className="text-red-500 hover:text-red-600 transition">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Cart Item 2 */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-6">
                <img
                  alt="Croissant"
                  className="h-28 w-28 rounded-lg object-cover shadow-sm"
                  src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200&h=200&fit=crop"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-text-light mb-2">Croissant</h3>
                  <p className="text-sm text-text-light/70 mb-3">
                    Buttery, flaky French pastry
                  </p>
                  <p className="text-2xl font-bold text-primary">Rp 20.000</p>
                </div>
                <div className="flex flex-col items-end gap-4">
                  <div className="flex items-center gap-3 bg-background-light rounded-lg p-1">
                    <button className="w-8 h-8 rounded-md bg-white text-primary hover:bg-primary hover:text-white transition font-bold shadow-sm">
                      -
                    </button>
                    <span className="w-12 text-center font-bold text-lg">1</span>
                    <button className="w-8 h-8 rounded-md bg-white text-primary hover:bg-primary hover:text-white transition font-bold shadow-sm">
                      +
                    </button>
                  </div>
                  <button className="text-red-500 hover:text-red-600 transition">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Continue Shopping */}
            <Link href="/menu" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold mt-6">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-lg sticky top-24">
              <h3 className="text-2xl font-bold text-text-light mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-text-light/70">Subtotal (3 items)</span>
                  <span className="font-semibold text-text-light">Rp 70.000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-light/70">Tax (10%)</span>
                  <span className="font-semibold text-text-light">Rp 7.000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-light/70">Delivery Fee</span>
                  <span className="font-semibold text-green-600">FREE</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-text-light">Total</span>
                  <span className="text-3xl font-bold text-primary">Rp 77.000</span>
                </div>
              </div>

              <Link href="/order-confirmation">
                <button className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition shadow-md hover:shadow-lg mb-3">
                  Proceed to Checkout
                </button>
              </Link>
              
              <p className="text-xs text-text-light/60 text-center">
                Secure checkout powered by Kafé
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
