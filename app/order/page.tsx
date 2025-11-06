"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import { ToastContainer } from "@/components/Toast";

export default function OrderPage() {
  const [orderType, setOrderType] = useState<"dine-in" | "takeaway" | "delivery">("dine-in");
  const { items, addToCart, updateQuantity, removeFromCart, getCartTotal, getCartCount } = useCart();
  const [toasts, setToasts] = useState<Array<{ id: string; message: string; type?: 'success' | 'error' | 'info' }>>([]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const popularItems = [
    {
      id: 2,
      name: "Cappuccino",
      description: "Espresso with steamed milk and foam",
      price: 25000,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCqESkSzOVWZIvtG8DXxm2gLUOpygoZ4Wb6b4JvFrMmHaguxusi2yn0J-Z9fOV3AtYNgXVoDDtMF7eLchbCO0GibMSSr-5i8rgMua22egaz6a5zIlos__k_HLfUqEkkLdwzJcsuUSO7vsn_iaYk6uQemzPFUEEIeIFW-mbiP9jv5KFC1D-ffaDUwx2bJ3bN1BxhJJOmbVaTrL0sbRpiSykRNttuaYhmXUrY9OgXq9fv6KD7rMmVZrWSMTQPO-5nxrFQBRjEq2v3BRMV",
      category: "Coffee"
    },
    {
      id: 3,
      name: "Latte",
      description: "Espresso with steamed milk",
      price: 25000,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3C_ceOnOxRWIMw7CdfcS_Q7SdLn67fOZgCIaz0pesCOvJ3w9LJQ9P7HDGbUz4bmRkYQIn738XW0RTsvIXf9beaIa4nLQjwzd4W9MIZG3P4an7BBGkERIF9TzCwnLn1siZPSgcIePtaC3rrIdSFllmor1hU5BXmOcoXUOXP3-4Z9M0Y-RGMtEhuVqQf6YuepMN0oKKVG5wevBhdV_2sCSfhh5HPgKOdVZI9c_CcfHBSxkF4zjAsXu4UE-dJkUz5R7wIGd0uWj87Fid",
      category: "Coffee"
    },
    {
      id: 9,
      name: "Croissant",
      description: "Buttery, flaky French pastry",
      price: 20000,
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300&h=300&fit=crop",
      category: "Pastry"
    },
    {
      id: 13,
      name: "Club Sandwich",
      description: "Triple-decker with chicken and bacon",
      price: 45000,
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300&h=300&fit=crop",
      category: "Food"
    },
    {
      id: 6,
      name: "Green Tea",
      description: "Refreshing green tea",
      price: 18000,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZfxs54qE9cCi7Hb1r0ULCFsIQm6cJ4NAc72qVlBM3GzTwUhiAz1KXASmRWqLeRDsCkSq9kmmuaqEjRjv_rGzqsPFC-mCxKwEPI_Tj-OhpYtxKVB4vnXlxtIGzCLxem6F1QU0ue2eluze_yES6yRbeDFNcZqhtKrlj27nHZpdw2CSoL39QYY9A8ywo9sHr1xq4b6FAp2b9xLgOx3ahTkitAtekAlOpQiF4sbyoJgmhgvTFcELAH4UbfWR8jv6rNB8z2ZV7l4oUajkN",
      category: "Tea"
    },
    {
      id: 10,
      name: "Chocolate Muffin",
      description: "Rich chocolate muffin",
      price: 18000,
      image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=300&h=300&fit=crop",
      category: "Pastry"
    },
  ];

  const handleAddToCart = (item: typeof popularItems[0]) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      category: item.category,
      description: item.description,
    });
    showToast(`${item.name} added to cart!`, 'success');
  };

  const subtotal = getCartTotal();
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <main className="min-h-screen bg-background-light">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 font-serif">Quick Order</h1>
            <p className="text-xl md:text-2xl opacity-90 mb-8">
              Fast, easy, and delicious - order your favorites now
            </p>

            {/* Order Type Selection */}
            <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
              <button
                onClick={() => setOrderType("dine-in")}
                className={`flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-lg transition-all ${
                  orderType === "dine-in"
                    ? "bg-white text-primary shadow-lg scale-105"
                    : "bg-white/20 hover:bg-white/30"
                }`}
              >
                <span className="material-symbols-outlined text-2xl">restaurant</span>
                Dine In
              </button>
              <button
                onClick={() => setOrderType("takeaway")}
                className={`flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-lg transition-all ${
                  orderType === "takeaway"
                    ? "bg-white text-primary shadow-lg scale-105"
                    : "bg-white/20 hover:bg-white/30"
                }`}
              >
                <span className="material-symbols-outlined text-2xl">shopping_bag</span>
                Takeaway
              </button>
              <button
                onClick={() => setOrderType("delivery")}
                className={`flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-lg transition-all ${
                  orderType === "delivery"
                    ? "bg-white text-primary shadow-lg scale-105"
                    : "bg-white/20 hover:bg-white/30"
                }`}
              >
                <span className="material-symbols-outlined text-2xl">local_shipping</span>
                Delivery
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Menu Items */}
            <div className="lg:col-span-2">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-text-light">Popular Items</h2>
                <Link href="/menu" className="text-primary hover:text-primary/80 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                  View All Menu
                  <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {popularItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
                  >
                    <div className="flex gap-4 p-4">
                      <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded-full font-semibold">
                          {item.category}
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col">
                        <h3 className="text-lg font-bold text-text-light mb-1">{item.name}</h3>
                        <p className="text-sm text-text-light/70 mb-2 line-clamp-2">{item.description}</p>
                        <div className="mt-auto flex items-center justify-between">
                          <span className="text-xl font-bold text-primary">
                            Rp {item.price.toLocaleString('id-ID')}
                          </span>
                          <button
                            onClick={() => handleAddToCart(item)}
                            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold text-sm shadow-md flex items-center gap-1 hover:scale-105 active:scale-95"
                          >
                            <span className="material-symbols-outlined text-lg">add</span>
                            Add
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Browse Full Menu */}
              <div className="mt-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl p-8 text-center hover:scale-[1.02] transition-transform">
                <h3 className="text-2xl font-bold text-text-light mb-3">Looking for something else?</h3>
                <p className="text-text-light/70 mb-4">Explore our full menu with more options</p>
                <Link
                  href="/menu"
                  className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold shadow-md hover:scale-105 active:scale-95"
                >
                  Browse Full Menu
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
                <div className="flex items-center gap-2 mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl">receipt_long</span>
                  <h3 className="text-2xl font-bold text-text-light">Your Order</h3>
                </div>

                {items.length === 0 ? (
                  <div className="text-center py-12">
                    <span className="material-symbols-outlined text-6xl text-text-light/20 mb-4 block">shopping_cart</span>
                    <p className="text-text-light/60">No items added yet</p>
                    <p className="text-sm text-text-light/50 mt-2">Start adding items to your order</p>
                  </div>
                ) : (
                  <>
                    {/* Order Items */}
                    <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
                      {items.map((item) => (
                        <div key={item.id} className="flex gap-3 bg-background-light/50 rounded-lg p-3 hover:bg-background-light transition">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h4 className="font-bold text-text-light text-sm">{item.name}</h4>
                            <p className="text-primary font-semibold text-sm">
                              Rp {item.price.toLocaleString('id-ID')}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-6 h-6 rounded-md bg-white border border-primary/20 text-primary hover:bg-primary hover:text-white transition flex items-center justify-center"
                              >
                                <span className="material-symbols-outlined text-sm">remove</span>
                              </button>
                              <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-6 h-6 rounded-md bg-white border border-primary/20 text-primary hover:bg-primary hover:text-white transition flex items-center justify-center"
                              >
                                <span className="material-symbols-outlined text-sm">add</span>
                              </button>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="ml-auto text-red-500 hover:text-red-600"
                              >
                                <span className="material-symbols-outlined text-lg">delete</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Type Info */}
                    <div className="bg-primary/10 rounded-lg p-3 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="material-symbols-outlined text-primary">
                          {orderType === "dine-in" ? "restaurant" : orderType === "takeaway" ? "shopping_bag" : "local_shipping"}
                        </span>
                        <span className="font-semibold text-text-light capitalize">{orderType.replace("-", " ")}</span>
                      </div>
                    </div>

                    {/* Totals */}
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between text-text-light/70">
                        <span>Subtotal ({getCartCount()} items)</span>
                        <span className="font-semibold">Rp {subtotal.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between text-text-light/70">
                        <span>Tax (10%)</span>
                        <span className="font-semibold">Rp {tax.toLocaleString('id-ID')}</span>
                      </div>
                      {orderType === "delivery" && (
                        <div className="flex justify-between text-text-light/70">
                          <span>Delivery Fee</span>
                          <span className="font-semibold text-green-600">FREE</span>
                        </div>
                      )}
                      <div className="border-t border-gray-200 pt-3">
                        <div className="flex justify-between items-center">
                          <span className="text-xl font-bold text-text-light">Total</span>
                          <span className="text-2xl font-bold text-primary">
                            Rp {total.toLocaleString('id-ID')}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <Link href="/order-confirmation">
                      <button className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition shadow-md hover:shadow-lg mb-3 flex items-center justify-center gap-2 hover:scale-105 active:scale-95">
                        <span className="material-symbols-outlined">check_circle</span>
                        Place Order
                      </button>
                    </Link>
                    <Link href="/cart">
                      <button className="w-full bg-gray-200 text-text-light py-3 rounded-lg font-semibold hover:bg-gray-300 transition">
                        View Full Cart
                      </button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
