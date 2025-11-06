import Link from "next/link";

export default function OrderConfirmation() {
  return (
    <main className="min-h-screen bg-background-light py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
            <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-text-light mb-4 font-serif">
            Order Confirmed!
          </h1>
          <p className="text-xl text-text-light/70">
            Thank you for your order. We'll start preparing it right away.
          </p>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <div className="flex justify-between items-start mb-8 pb-6 border-b border-gray-200">
            <div>
              <p className="text-sm text-text-light/60 mb-1">Order Number</p>
              <p className="text-2xl font-bold text-primary">#KAFE-12045</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-text-light/60 mb-1">Status</p>
              <span className="inline-block px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg font-semibold text-sm">
                Preparing
              </span>
            </div>
          </div>

          {/* Order Items */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-text-light mb-4">Order Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-text-light">2x Cappuccino</p>
                  <p className="text-sm text-text-light/60">Espresso with steamed milk and foam</p>
                </div>
                <p className="font-bold text-primary">Rp 50.000</p>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-text-light">1x Croissant</p>
                  <p className="text-sm text-text-light/60">Buttery, flaky French pastry</p>
                </div>
                <p className="font-bold text-primary">Rp 20.000</p>
              </div>
            </div>
          </div>

          {/* Total */}
          <div className="border-t border-gray-200 pt-6">
            <div className="space-y-3">
              <div className="flex justify-between text-text-light/70">
                <span>Subtotal</span>
                <span>Rp 70.000</span>
              </div>
              <div className="flex justify-between text-text-light/70">
                <span>Tax (10%)</span>
                <span>Rp 7.000</span>
              </div>
              <div className="flex justify-between text-2xl font-bold text-text-light pt-3 border-t border-gray-200">
                <span>Total</span>
                <span className="text-primary">Rp 77.000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="bg-primary/10 rounded-xl p-6 mb-8">
          <h3 className="font-bold text-text-light mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Estimated Preparation Time
          </h3>
          <p className="text-text-light/80">Your order will be ready in approximately <strong>15-20 minutes</strong></p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/menu" className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold text-center shadow-md">
            Order Again
          </Link>
          <Link href="/" className="px-8 py-3 bg-white text-primary border-2 border-primary rounded-lg hover:bg-primary hover:text-white transition font-semibold text-center">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
