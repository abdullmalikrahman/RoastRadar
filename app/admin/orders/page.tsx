"use client";

import { useState } from "react";

export default function OrderManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");

  const statusCategories = [
    { name: "All", count: 24, color: "gray" },
    { name: "Pending", count: 8, color: "yellow" },
    { name: "Preparing", count: 6, color: "blue" },
    { name: "Ready", count: 5, color: "purple" },
    { name: "Completed", count: 15, color: "green" },
    { name: "Cancelled", count: 2, color: "red" },
  ];

  const orders = [
    {
      id: "#ORD-2024-001",
      customer: "Budi Santoso",
      avatar: "B",
      items: ["2x Cappuccino", "1x Croissant", "1x Latte"],
      total: "Rp 75.000",
      status: "Pending",
      time: "10 mins ago",
      type: "Dine In",
      payment: "Cash",
    },
    {
      id: "#ORD-2024-002",
      customer: "Ani Yudhoyono",
      avatar: "A",
      items: ["1x Latte", "1x Americano", "2x Muffin"],
      total: "Rp 82.000",
      status: "Preparing",
      time: "15 mins ago",
      type: "Takeaway",
      payment: "Card",
    },
    {
      id: "#ORD-2024-003",
      customer: "Citra Lestari",
      avatar: "C",
      items: ["2x Manual Brew V60", "1x Croissant"],
      total: "Rp 70.000",
      status: "Ready",
      time: "20 mins ago",
      type: "Delivery",
      payment: "E-Wallet",
    },
    {
      id: "#ORD-2024-004",
      customer: "Dewi Anggraini",
      avatar: "D",
      items: ["3x Latte", "2x Donut", "1x Croissant", "1x Espresso"],
      total: "Rp 145.000",
      status: "Completed",
      time: "1 hour ago",
      type: "Dine In",
      payment: "Card",
    },
    {
      id: "#ORD-2024-005",
      customer: "Eko Prasetyo",
      avatar: "E",
      items: ["1x Americano", "1x Brownies"],
      total: "Rp 45.000",
      status: "Preparing",
      time: "25 mins ago",
      type: "Takeaway",
      payment: "Cash",
    },
    {
      id: "#ORD-2024-006",
      customer: "Farah Diba",
      avatar: "F",
      items: ["1x Matcha Latte", "2x Club Sandwich"],
      total: "Rp 118.000",
      status: "Pending",
      time: "5 mins ago",
      type: "Dine In",
      payment: "E-Wallet",
    },
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      Pending: "bg-yellow-100 text-yellow-700 border-yellow-300",
      Preparing: "bg-blue-100 text-blue-700 border-blue-300",
      Ready: "bg-purple-100 text-purple-700 border-purple-300",
      Completed: "bg-green-100 text-green-700 border-green-300",
      Cancelled: "bg-red-100 text-red-700 border-red-300",
    };
    return colors[status] || "bg-gray-100 text-gray-700 border-gray-300";
  };

  const getStatusIcon = (status: string) => {
    const icons: Record<string, string> = {
      Pending: "schedule",
      Preparing: "restaurant",
      Ready: "check_circle",
      Completed: "task_alt",
      Cancelled: "cancel",
    };
    return icons[status] || "help";
  };

  const getAvatarColor = (index: number) => {
    const colors = ["bg-blue-500", "bg-purple-500", "bg-pink-500", "bg-teal-500", "bg-orange-500", "bg-indigo-500"];
    return colors[index % colors.length];
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customer.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "All" || order.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getOrdersByStatus = (status: string) => {
    if (status === "All") return filteredOrders;
    return filteredOrders.filter(order => order.status === status);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary via-orange-500 to-amber-500 rounded-2xl shadow-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Order Management</h1>
            <p className="text-white/90">Track and manage all customer orders</p>
          </div>
          <div className="hidden lg:flex gap-3">
            <button className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl font-bold hover:bg-white/30 transition flex items-center gap-2">
              <span className="material-symbols-outlined">download</span>
              Export
            </button>
            <button className="bg-white text-primary px-6 py-3 rounded-xl font-bold hover:shadow-lg transition flex items-center gap-2">
              <span className="material-symbols-outlined">add</span>
              New Order
            </button>
          </div>
        </div>
      </div>

      {/* Stats & Filters */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-6">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              search
            </span>
            <input
              type="text"
              placeholder="Search by order ID or customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition"
            />
          </div>

          {/* View Toggle */}
          <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setViewMode("kanban")}
              className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 ${
                viewMode === "kanban" ? "bg-white text-primary shadow-md" : "text-gray-600"
              }`}
            >
              <span className="material-symbols-outlined">view_kanban</span>
              Orders
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 ${
                viewMode === "list" ? "bg-white text-primary shadow-md" : "text-gray-600"
              }`}
            >
              <span className="material-symbols-outlined">view_list</span>
              List
            </button>
          </div>
        </div>

        {/* Status Filter Chips */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          {statusCategories.map((status) => (
            <button
              key={status.name}
              onClick={() => setSelectedStatus(status.name)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                selectedStatus === status.name
                  ? "bg-gradient-to-r from-primary to-orange-500 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {status.name}
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                selectedStatus === status.name ? "bg-white/30" : "bg-gray-300"
              }`}>
                {status.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Kanban View */}
      {viewMode === "kanban" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {["Pending", "Preparing", "Ready", "Completed", "Cancelled"].map((status) => {
            const statusOrders = getOrdersByStatus(status);
            return (
              <div key={status} className="flex flex-col">
                <div className={`${getStatusColor(status)} rounded-xl p-4 mb-4 border-2`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined">{getStatusIcon(status)}</span>
                      <h3 className="font-bold">{status}</h3>
                    </div>
                    <span className="px-2 py-1 bg-white/50 rounded-lg text-sm font-bold">
                      {statusOrders.length}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-4 flex-1">
                  {statusOrders.map((order, index) => (
                    <div
                      key={order.id}
                      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all p-4 border border-gray-100 cursor-pointer group"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`${getAvatarColor(index)} w-10 h-10 rounded-full flex items-center justify-center text-white font-bold`}>
                            {order.avatar}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 group-hover:text-primary transition">
                              {order.customer}
                            </p>
                            <p className="text-xs text-gray-500">{order.id}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 mb-3">
                        {order.items.slice(0, 2).map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                            <span className="material-symbols-outlined text-primary text-xs">radio_button_checked</span>
                            {item}
                          </div>
                        ))}
                        {order.items.length > 2 && (
                          <p className="text-xs text-gray-400 pl-5">+{order.items.length - 2} more items</p>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                        <p className="font-bold text-primary">{order.total}</p>
                        <div className="flex gap-1">
                          <span className="px-2 py-1 bg-gray-100 rounded-lg text-xs font-semibold">{order.type}</span>
                          <span className="px-2 py-1 bg-gray-100 rounded-lg text-xs font-semibold">{order.payment}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                        <p className="text-xs text-gray-500">{order.time}</p>
                        <button className="p-1 hover:bg-gray-100 rounded-lg transition">
                          <span className="material-symbols-outlined text-gray-400 text-sm">more_vert</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List View */}
      {viewMode === "list" && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-6 font-bold text-gray-900">Order</th>
                  <th className="text-left py-4 px-6 font-bold text-gray-900">Customer</th>
                  <th className="text-left py-4 px-6 font-bold text-gray-900">Items</th>
                  <th className="text-left py-4 px-6 font-bold text-gray-900">Type</th>
                  <th className="text-left py-4 px-6 font-bold text-gray-900">Total</th>
                  <th className="text-left py-4 px-6 font-bold text-gray-900">Status</th>
                  <th className="text-center py-4 px-6 font-bold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order, index) => (
                  <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="py-4 px-6">
                      <div>
                        <p className="font-bold text-gray-900">{order.id}</p>
                        <p className="text-xs text-gray-500">{order.time}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className={`${getAvatarColor(index)} w-10 h-10 rounded-full flex items-center justify-center text-white font-bold`}>
                          {order.avatar}
                        </div>
                        <p className="font-semibold text-gray-900">{order.customer}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm text-gray-600">{order.items.join(", ")}</p>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-col gap-1">
                        <span className="px-2 py-1 bg-gray-100 rounded-lg text-xs font-semibold w-fit">{order.type}</span>
                        <span className="px-2 py-1 bg-gray-100 rounded-lg text-xs font-semibold w-fit">{order.payment}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-bold text-primary">{order.total}</p>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-2 rounded-xl text-xs font-bold border-2 flex items-center gap-1 w-fit ${getStatusColor(order.status)}`}>
                        <span className="material-symbols-outlined text-sm">{getStatusIcon(order.status)}</span>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex justify-center gap-2">
                        <button className="p-2 hover:bg-primary/10 rounded-lg transition text-primary" title="View Details">
                          <span className="material-symbols-outlined">visibility</span>
                        </button>
                        <button className="p-2 hover:bg-blue-50 rounded-lg transition text-blue-600" title="Edit">
                          <span className="material-symbols-outlined">edit</span>
                        </button>
                        <button className="p-2 hover:bg-green-50 rounded-lg transition text-green-600" title="Print">
                          <span className="material-symbols-outlined">print</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredOrders.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-100">
          <span className="material-symbols-outlined text-8xl text-gray-300 mb-4">receipt_long_off</span>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No orders found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
}
