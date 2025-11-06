export default function OrderConfirmationPage() {
  return (
    <main className="flex-grow container mx-auto px-4 py-12 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-2xl text-center">
        <div className="bg-white/50 dark:bg-background-dark/50 rounded-xl shadow-lg p-8">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/50">
            <svg
              className="h-8 w-8 text-green-500 dark:text-green-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </div>

          <h2 className="text-4xl font-extrabold text-primary">Thank You For Your Order!</h2>
          <p className="mt-2 text-lg text-primary/70 dark:text-primary/60">
            Your order has been placed successfully.
          </p>

          <div className="mt-8 text-left border-t border-primary/20 dark:border-primary/30 pt-8 space-y-6">
            <div className="flex justify-between items-center">
              <p className="text-primary/80 dark:text-primary/70">Order Number:</p>
              <p className="font-bold text-lg">#KAFE-12045</p>
            </div>

            <div className="flex justify-between items-center">
              <p className="text-primary/80 dark:text-primary/70">Order Status:</p>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/20 text-primary">
                Preparing
              </span>
            </div>

            <div className="flex justify-between items-center">
              <p className="text-primary/80 dark:text-primary/70">Estimated Pickup Time:</p>
              <p className="font-bold text-lg">10-15 minutes</p>
            </div>

            <div className="mt-6 border-t border-primary/20 dark:border-primary/30 pt-6">
              <h3 className="text-xl font-bold text-primary mb-4">Order Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>2x Cappuccino</span>
                  <span>Rp 50.000</span>
                </div>
                <div className="flex justify-between">
                  <span>1x Herbal Tea</span>
                  <span>Rp 20.000</span>
                </div>
                <div className="flex justify-between text-primary/80 dark:text-primary/70">
                  <span>Tax (10%)</span>
                  <span>Rp 7.000</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t border-primary/20 dark:border-primary/30 pt-3 mt-3">
                  <span>Total</span>
                  <span className="text-primary">Rp 77.000</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <a
              className="w-full inline-block rounded-lg bg-primary px-8 py-3 text-lg font-bold text-white hover:bg-primary/90 transition-colors"
              href="/menu"
            >
              Back to Menu
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
