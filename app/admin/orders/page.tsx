"use client";

import { useState } from "react";

export default function OrderManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Filter by Status");

  const orders = [
    {
      id: "#12345",
      customer: "Budi Santoso",
      items: "2x Cappuccino, 1x Croissant",
      total: "Rp 75.000",
      status: "Completed",
    },
    {
      id: "#12346",
      customer: "Ani Yudhoyono",
      items: "1x Latte, 1x Americano",
      total: "Rp 52.000",
      status: "In Process",
    },
    {
      id: "#12347",
      customer: "Citra Lestari",
      items: "2x Manual Brew V60",
      total: "Rp 50.000",
      status: "Waiting",
    },
    {
      id: "#12348",
      customer: "Dewi Anggraini",
      items: "3x Latte, 2x Donut, 1x Croissant",
      total: "Rp 120.000",
      status: "Completed",
    },
    {
      id: "#12349",
      customer: "Eko Prasetyo",
      items: "1x Americano, 1x Brownies",
      total: "Rp 45.000",
      status: "Cancelled",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700 border-green-200";
      case "In Process":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Waiting":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Cancelled":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="space-y-8">
      {/* Orders List */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-primary/10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h2 className="text-xl font-bold text-primary">All Orders</h2>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary/60">
                search
              </span>
              <input
                type="text"
                placeholder="Search by customer or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-64 pl-10 pr-4 py-2 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
              />
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
            >
              <option>Filter by Status</option>
              <option>Completed</option>
              <option>In Process</option>
              <option>Waiting</option>
              <option>Cancelled</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary/20">
                <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Order ID</th>
                <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Customer</th>
                <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Items</th>
                <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Total</th>
                <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Status</th>
                <th className="text-center py-3 px-4 font-semibold text-text-light text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-primary/5 hover:bg-primary/5 transition">
                  <td className="py-4 px-4 font-medium text-text-light">{order.id}</td>
                  <td className="py-4 px-4 text-text-light/80">{order.customer}</td>
                  <td className="py-4 px-4 text-text-light/80 text-sm">{order.items}</td>
                  <td className="py-4 px-4 text-text-light/80">{order.total}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex justify-center gap-2">
                      <button className="p-2 hover:bg-primary/10 rounded-lg transition text-primary" title="View Details">
                        <span className="material-symbols-outlined text-xl">visibility</span>
                      </button>
                      <button className="p-2 hover:bg-primary/10 rounded-lg transition text-primary" title="Edit Order">
                        <span className="material-symbols-outlined text-xl">edit</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 pt-6 border-t border-primary/10">
          <p className="text-sm text-text-light/70">Showing 1 to 5 of 20 orders</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg border border-primary/20 text-text-light hover:bg-primary/10 transition font-medium">
              Previous
            </button>
            <button className="px-4 py-2 rounded-lg border border-primary/20 text-text-light hover:bg-primary/10 transition font-medium">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
