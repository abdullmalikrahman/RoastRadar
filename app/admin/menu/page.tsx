"use client";

import { useState } from "react";

export default function MenuManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);

  const categories = [
    { name: "All", icon: "grid_view", count: 24 },
    { name: "Coffee", icon: "local_cafe", count: 8 },
    { name: "Tea", icon: "emoji_food_beverage", count: 5 },
    { name: "Pastry", icon: "bakery_dining", count: 6 },
    { name: "Food", icon: "restaurant", count: 5 },
  ];

  const menuItems = [
    {
      id: 1,
      name: "Cappuccino",
      category: "Coffee",
      price: "25.000",
      description: "Rich espresso with steamed milk and foam",
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop",
      stock: 45,
      status: "Available",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Croissant",
      category: "Pastry",
      price: "20.000",
      description: "Buttery, flaky French pastry",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=400&fit=crop",
      stock: 23,
      status: "Available",
      rating: 4.9,
    },
    {
      id: 3,
      name: "Matcha Latte",
      category: "Tea",
      price: "28.000",
      description: "Japanese green tea with steamed milk",
      image: "https://images.unsplash.com/photo-1536013146277-68c8d2b9d4f5?w=400&h=400&fit=crop",
      stock: 32,
      status: "Available",
      rating: 4.7,
    },
    {
      id: 4,
      name: "Club Sandwich",
      category: "Food",
      price: "45.000",
      description: "Triple-decker with chicken, bacon, and veggies",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=400&fit=crop",
      stock: 15,
      status: "Available",
      rating: 4.6,
    },
    {
      id: 5,
      name: "Espresso",
      category: "Coffee",
      price: "18.000",
      description: "Strong, concentrated coffee shot",
      image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=400&fit=crop",
      stock: 50,
      status: "Available",
      rating: 4.9,
    },
    {
      id: 6,
      name: "Chocolate Muffin",
      category: "Pastry",
      price: "22.000",
      description: "Moist chocolate chip muffin",
      image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&h=400&fit=crop",
      stock: 0,
      status: "Out of Stock",
      rating: 4.5,
    },
    {
      id: 7,
      name: "Green Tea",
      category: "Tea",
      price: "15.000",
      description: "Traditional Japanese green tea",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop",
      stock: 38,
      status: "Available",
      rating: 4.4,
    },
    {
      id: 8,
      name: "Latte",
      category: "Coffee",
      price: "26.000",
      description: "Espresso with steamed milk",
      image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&h=400&fit=crop",
      stock: 41,
      status: "Available",
      rating: 4.8,
    },
  ];

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary via-orange-500 to-amber-500 rounded-2xl shadow-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Menu Management</h1>
            <p className="text-white/90">Manage your café's delicious offerings</p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-white text-primary px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all flex items-center gap-2 hover:scale-105"
          >
            <span className="material-symbols-outlined">add_circle</span>
            Add New Item
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${
                selectedCategory === category.name
                  ? 'bg-gradient-to-r from-primary to-orange-500 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="material-symbols-outlined">{category.icon}</span>
              {category.name}
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                selectedCategory === category.name ? 'bg-white/30' : 'bg-gray-300'
              }`}>
                {category.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl">
            search
          </span>
          <input
            type="text"
            placeholder="Search by name, category, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-14 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition text-lg"
          />
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden bg-gray-100">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 flex gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg ${
                  item.status === 'Available' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-red-500 text-white'
                }`}>
                  {item.status}
                </span>
              </div>
              <div className="absolute bottom-3 left-3">
                <div className="flex items-center gap-1 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg shadow-md">
                  <span className="material-symbols-outlined text-yellow-500 text-sm">star</span>
                  <span className="text-sm font-bold text-gray-900">{item.rating}</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="mb-3">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-xs font-semibold px-2 py-1 bg-primary/10 text-primary rounded-lg">
                    {item.category}
                  </span>
                </div>
                <p className="text-sm text-gray-500 line-clamp-2">{item.description}</p>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-2xl font-bold text-primary">Rp {item.price}</p>
                  <p className="text-xs text-gray-500">
                    <span className="material-symbols-outlined text-xs align-middle">inventory</span>
                    {item.stock} in stock
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors">
                  <span className="material-symbols-outlined text-sm">edit</span>
                  Edit
                </button>
                <button className="px-4 py-2.5 bg-red-50 text-red-600 font-semibold rounded-xl hover:bg-red-100 transition-colors">
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-100">
          <span className="material-symbols-outlined text-8xl text-gray-300 mb-4">search_off</span>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No items found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Add Modal (Placeholder) */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-primary to-orange-500 p-6 text-white rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Add New Menu Item</h2>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-gray-900 mb-2">Item Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Cappuccino"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Category</label>
                  <select className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition">
                    <option>Coffee</option>
                    <option>Tea</option>
                    <option>Pastry</option>
                    <option>Food</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Price (Rp)</label>
                  <input
                    type="number"
                    placeholder="25000"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition"
                  />
                </div>
                
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-gray-900 mb-2">Description</label>
                  <textarea
                    rows={3}
                    placeholder="Describe your item..."
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition resize-none"
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Stock</label>
                  <input
                    type="number"
                    placeholder="50"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Status</label>
                  <select className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition">
                    <option>Available</option>
                    <option>Out of Stock</option>
                  </select>
                </div>
                
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-gray-900 mb-2">Upload Image</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary transition cursor-pointer">
                    <span className="material-symbols-outlined text-5xl text-gray-400 mb-2">cloud_upload</span>
                    <p className="text-gray-600 font-medium">Click to upload or drag and drop</p>
                    <p className="text-sm text-gray-400">PNG, JPG up to 10MB</p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-orange-500 text-white font-bold rounded-xl hover:shadow-lg transition-all">
                  Save Item
                </button>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="px-6 py-3 bg-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-300 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
