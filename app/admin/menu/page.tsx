"use client";

import { useState } from "react";

export default function MenuManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");

  const menuItems = [
    {
      id: 1,
      name: "Cappuccino",
      category: "Coffee",
      price: "Rp 25.000",
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=100&h=100&fit=crop",
    },
    {
      id: 2,
      name: "Croissant",
      category: "Pastry",
      price: "Rp 20.000",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=100&h=100&fit=crop",
    },
    {
      id: 3,
      name: "Matcha Latte",
      category: "Non-Coffee",
      price: "Rp 28.000",
      image: "https://images.unsplash.com/photo-1536013146277-68c8d2b9d4f5?w=100&h=100&fit=crop",
    },
    {
      id: 4,
      name: "Nasi Goreng Spesial",
      category: "Main Course",
      price: "Rp 45.000",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=100&h=100&fit=crop",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Add/Edit Form */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-primary/10">
        <h2 className="text-xl font-bold text-primary mb-6">Add/Edit Menu Item</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-text-light mb-2">Item Name</label>
            <input
              type="text"
              placeholder="e.g., Cappuccino"
              className="w-full px-4 py-2.5 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-light mb-2">Category</label>
            <select className="w-full px-4 py-2.5 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition">
              <option>Coffee</option>
              <option>Tea</option>
              <option>Pastry</option>
              <option>Non-Coffee</option>
              <option>Main Course</option>
            </select>
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-text-light mb-2">Description</label>
            <textarea
              rows={3}
              placeholder="e.g., A classic coffee drink with steamed milk foam."
              className="w-full px-4 py-2.5 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition resize-none"
            ></textarea>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-light mb-2">Price</label>
            <input
              type="text"
              placeholder="e.g., 25000"
              className="w-full px-4 py-2.5 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-light mb-2">Item Image</label>
            <div className="flex gap-2">
              <label className="flex-1 px-4 py-2.5 rounded-lg border border-primary/20 bg-primary text-white font-semibold text-center cursor-pointer hover:bg-primary/90 transition">
                Choose File
                <input type="file" className="hidden" accept="image/*" />
              </label>
              <span className="flex items-center px-4 text-sm text-text-light/60">No file chosen</span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-3 mt-6">
          <button className="px-6 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition shadow-md">
            Save Item
          </button>
          <button className="px-6 py-2.5 bg-gray-200 text-text-light font-semibold rounded-lg hover:bg-gray-300 transition">
            Cancel
          </button>
        </div>
      </div>

      {/* Menu List */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-primary/10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h2 className="text-xl font-bold text-primary">Menu List</h2>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary/60">
                search
              </span>
              <input
                type="text"
                placeholder="Search menu..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-64 pl-10 pr-4 py-2 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
              />
            </div>
            
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
            >
              <option>All Categories</option>
              <option>Coffee</option>
              <option>Tea</option>
              <option>Pastry</option>
              <option>Non-Coffee</option>
              <option>Main Course</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary/20">
                <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Image</th>
                <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Item Name</th>
                <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Category</th>
                <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Price</th>
                <th className="text-center py-3 px-4 font-semibold text-text-light text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {menuItems.map((item) => (
                <tr key={item.id} className="border-b border-primary/5 hover:bg-primary/5 transition">
                  <td className="py-4 px-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  </td>
                  <td className="py-4 px-4 font-medium text-text-light">{item.name}</td>
                  <td className="py-4 px-4 text-text-light/80">{item.category}</td>
                  <td className="py-4 px-4 text-text-light/80">{item.price}</td>
                  <td className="py-4 px-4">
                    <div className="flex justify-center gap-2">
                      <button className="p-2 hover:bg-primary/10 rounded-lg transition text-primary">
                        <span className="material-symbols-outlined text-xl">edit</span>
                      </button>
                      <button className="p-2 hover:bg-red-100 rounded-lg transition text-red-600">
                        <span className="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
