"use client";

export default function CartPage() {
  return (
    <main className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h2 className="text-4xl font-extrabold text-primary">Your Cart</h2>
        <p className="mt-2 text-lg text-primary/70 dark:text-primary/60">
          Review your items and proceed to checkout.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="space-y-6">
            {/* Cart Item 1 */}
            <div className="flex items-center gap-6 rounded-lg bg-white/50 p-4 shadow-md dark:bg-background-dark/50">
              <img
                alt="Cappuccino"
                className="h-24 w-24 rounded-md object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqESkSzOVWZIvtG8DXxm2gLUOpygoZ4Wb6b4JvFrMmHaguxusi2yn0J-Z9fOV3AtYNgXVoDDtMF7eLchbCO0GibMSSr-5i8rgMua22egaz6a5zIlos__k_HLfUqEkkLdwzJcsuUSO7vsn_iaYk6uQemzPFUEEIeIFW-mbiP9jv5KFC1D-ffaDUwx2bJ3bN1BxhJJOmbVaTrL0sbRpiSykRNttuaYhmXUrY9OgXq9fv6KD7rMmVZrWSMTQPO-5nxrFQBRjEq2v3BRMV"
              />
              <div className="flex-1">
                <h3 className="text-lg font-bold">Cappuccino</h3>
                <p className="text-sm text-primary/80 dark:text-primary/70">
                  Espresso with steamed milk and foam
                </p>
                <p className="mt-1 text-lg font-bold text-primary">Rp 25.000</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-lg border border-primary/20 dark:border-primary/30">
                  <button className="px-3 py-1 text-lg text-primary hover:bg-primary/10 dark:hover:bg-primary/20">
                    -
                  </button>
                  <span className="px-4 py-1 font-bold">2</span>
                  <button className="px-3 py-1 text-lg text-primary hover:bg-primary/10 dark:hover:bg-primary/20">
                    +
                  </button>
                </div>
                <button className="text-primary/50 hover:text-red-500 dark:text-primary/70 dark:hover:text-red-400">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Cart Item 2 */}
            <div className="flex items-center gap-6 rounded-lg bg-white/50 p-4 shadow-md dark:bg-background-dark/50">
              <img
                alt="Herbal Tea"
                className="h-24 w-24 rounded-md object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLqUnrUYubknHSBk6HQi0PxOipaGLJ3DerbUpNKEgFpuYWUBpEuXiZEgIW1L-lLeZ_QuTjVrnH8KZCUg563z3F9IFCNm3O0MunWSIUGZrjt2jyoRy53_AZpFAgiHdK5XiD3RbpklZ7lNsxHvRerqWlAb6W-BRy3G-njrf9wVqzscCw-DIivO2XHwy5MWooEm_PWlkbNKeQhiB11knVQw437ld0CHhH0tOCAyFwTBUblNqEtvBXxcVY8XSYIdBlwxnjGm3YY-JVCHVD"
              />
              <div className="flex-1">
                <h3 className="text-lg font-bold">Herbal Tea</h3>
                <p className="text-sm text-primary/80 dark:text-primary/70">
                  Caffeine-free herbal infusions
                </p>
                <p className="mt-1 text-lg font-bold text-primary">Rp 20.000</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-lg border border-primary/20 dark:border-primary/30">
                  <button className="px-3 py-1 text-lg text-primary hover:bg-primary/10 dark:hover:bg-primary/20">
                    -
                  </button>
                  <span className="px-4 py-1 font-bold">1</span>
                  <button className="px-3 py-1 text-lg text-primary hover:bg-primary/10 dark:hover:bg-primary/20">
                    +
                  </button>
                </div>
                <button className="text-primary/50 hover:text-red-500 dark:text-primary/70 dark:hover:text-red-400">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="rounded-lg bg-white/50 p-6 shadow-md dark:bg-background-dark/50">
            <h3 className="mb-6 text-xl font-bold text-primary">Order Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <p className="text-primary/80 dark:text-primary/70">Subtotal</p>
                <p className="font-semibold">Rp 70.000</p>
              </div>
              <div className="flex justify-between">
                <p className="text-primary/80 dark:text-primary/70">Tax (10%)</p>
                <p className="font-semibold">Rp 7.000</p>
              </div>
              <div className="border-t border-primary/20 pt-4 dark:border-primary/30">
                <div className="flex justify-between">
                  <p className="text-lg font-bold">Total</p>
                  <p className="text-lg font-bold text-primary">Rp 77.000</p>
                </div>
              </div>
            </div>
            <button className="mt-8 w-full rounded-lg bg-primary py-3 text-lg font-bold text-white hover:bg-primary/90">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
