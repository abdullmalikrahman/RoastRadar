"use client";

import { useState } from "react";

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const roleCategories = [
    { name: "All", count: 25, icon: "group" },
    { name: "Admin", count: 3, icon: "admin_panel_settings" },
    { name: "Manager", count: 5, icon: "supervisor_account" },
    { name: "Staff", count: 12, icon: "badge" },
    { name: "Customer", count: 5, icon: "person" },
  ];

  const users = [
    {
      id: 1,
      name: "Budi Santoso",
      email: "budi.santoso@kaferoast.com",
      role: "Admin",
      status: "Active",
      avatar: "B",
      phone: "+62 812-3456-7890",
      joinDate: "Jan 2023",
      orders: 156,
      spent: "Rp 4.500.000",
    },
    {
      id: 2,
      name: "Citra Lestari",
      email: "citra.lestari@kaferoast.com",
      role: "Manager",
      status: "Active",
      avatar: "C",
      phone: "+62 813-4567-8901",
      joinDate: "Mar 2023",
      orders: 89,
      spent: "Rp 2.100.000",
    },
    {
      id: 3,
      name: "Eko Prasetyo",
      email: "eko.prasetyo@gmail.com",
      role: "Customer",
      status: "Active",
      avatar: "E",
      phone: "+62 814-5678-9012",
      joinDate: "Jun 2023",
      orders: 45,
      spent: "Rp 1.250.000",
    },
    {
      id: 4,
      name: "Dewi Anggraini",
      email: "dewi.anggraini@yahoo.com",
      role: "Customer",
      status: "Inactive",
      avatar: "D",
      phone: "+62 815-6789-0123",
      joinDate: "Aug 2023",
      orders: 12,
      spent: "Rp 380.000",
    },
    {
      id: 5,
      name: "Farah Diba",
      email: "farah.diba@kaferoast.com",
      role: "Staff",
      status: "Active",
      avatar: "F",
      phone: "+62 816-7890-1234",
      joinDate: "Feb 2024",
      orders: 234,
      spent: "Rp 5.800.000",
    },
    {
      id: 6,
      name: "Gita Savitri",
      email: "gita.savitri@gmail.com",
      role: "Customer",
      status: "Active",
      avatar: "G",
      phone: "+62 817-8901-2345",
      joinDate: "May 2024",
      orders: 67,
      spent: "Rp 1.890.000",
    },
    {
      id: 7,
      name: "Hadi Wijaya",
      email: "hadi.wijaya@kaferoast.com",
      role: "Staff",
      status: "Active",
      avatar: "H",
      phone: "+62 818-9012-3456",
      joinDate: "Apr 2024",
      orders: 178,
      spent: "Rp 4.200.000",
    },
    {
      id: 8,
      name: "Indah Permata",
      email: "indah.permata@outlook.com",
      role: "Customer",
      status: "Active",
      avatar: "I",
      phone: "+62 819-0123-4567",
      joinDate: "Sep 2024",
      orders: 23,
      spent: "Rp 650.000",
    },
  ];

  const getStatusColor = (status: string) => {
    return status === "Active"
      ? "bg-green-100 text-green-700 border-green-300"
      : "bg-gray-100 text-gray-700 border-gray-300";
  };

  const getRoleBadgeColor = (role: string) => {
    const colors: Record<string, string> = {
      Admin: "bg-red-100 text-red-700 border-red-300",
      Manager: "bg-purple-100 text-purple-700 border-purple-300",
      Staff: "bg-blue-100 text-blue-700 border-blue-300",
      Customer: "bg-gray-100 text-gray-700 border-gray-300",
    };
    return colors[role] || "bg-gray-100 text-gray-700 border-gray-300";
  };

  const getAvatarColor = (index: number) => {
    const colors = [
      "bg-gradient-to-br from-blue-500 to-blue-600",
      "bg-gradient-to-br from-purple-500 to-purple-600",
      "bg-gradient-to-br from-pink-500 to-pink-600",
      "bg-gradient-to-br from-teal-500 to-teal-600",
      "bg-gradient-to-br from-orange-500 to-orange-600",
      "bg-gradient-to-br from-indigo-500 to-indigo-600",
      "bg-gradient-to-br from-green-500 to-green-600",
      "bg-gradient-to-br from-red-500 to-red-600",
    ];
    return colors[index % colors.length];
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === "All" || user.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary via-orange-500 to-amber-500 rounded-2xl shadow-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">User Management</h1>
            <p className="text-white/90">Manage team members and customers</p>
          </div>
          <div className="hidden lg:flex gap-3">
            <button className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl font-bold hover:bg-white/30 transition flex items-center gap-2">
              <span className="material-symbols-outlined">download</span>
              Export
            </button>
            <button className="bg-white text-primary px-6 py-3 rounded-xl font-bold hover:shadow-lg transition flex items-center gap-2">
              <span className="material-symbols-outlined">person_add</span>
              Add User
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-6">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              search
            </span>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition"
            />
          </div>

          {/* View Toggle */}
          <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setViewMode("grid")}
              className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 ${
                viewMode === "grid" ? "bg-white text-primary shadow-md" : "text-gray-600"
              }`}
            >
              <span className="material-symbols-outlined">grid_view</span>
              Grid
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

        {/* Role Filter Chips */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          {roleCategories.map((role) => (
            <button
              key={role.name}
              onClick={() => setSelectedRole(role.name)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                selectedRole === role.name
                  ? "bg-gradient-to-r from-primary to-orange-500 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <span className="material-symbols-outlined">{role.icon}</span>
              {role.name}
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                selectedRole === role.name ? "bg-white/30" : "bg-gray-300"
              }`}>
                {role.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid View */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredUsers.map((user, index) => (
            <div
              key={user.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
            >
              {/* Header */}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 relative">
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${getStatusColor(user.status)}`}>
                    {user.status}
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <div className={`${getAvatarColor(index)} w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg mb-3 group-hover:scale-110 transition-transform`}>
                    {user.avatar}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 text-center group-hover:text-primary transition-colors">
                    {user.name}
                  </h3>
                  <p className="text-sm text-gray-500 text-center mt-1">{user.email}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center justify-center mb-4">
                  <span className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 ${getRoleBadgeColor(user.role)}`}>
                    {user.role}
                  </span>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">phone</span>
                      Phone
                    </span>
                    <span className="font-semibold text-gray-900">{user.phone}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">calendar_today</span>
                      Joined
                    </span>
                    <span className="font-semibold text-gray-900">{user.joinDate}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">shopping_bag</span>
                      Orders
                    </span>
                    <span className="font-semibold text-primary">{user.orders}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">payments</span>
                      Spent
                    </span>
                    <span className="font-semibold text-primary">{user.spent}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t border-gray-100">
                  <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-primary/10 text-primary font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-sm">edit</span>
                    Edit
                  </button>
                  <button className="px-3 py-2 bg-gray-100 text-gray-600 font-semibold rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors">
                    <span className="material-symbols-outlined">more_vert</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === "list" && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-6 font-bold text-gray-900">User</th>
                  <th className="text-left py-4 px-6 font-bold text-gray-900">Contact</th>
                  <th className="text-left py-4 px-6 font-bold text-gray-900">Role</th>
                  <th className="text-left py-4 px-6 font-bold text-gray-900">Status</th>
                  <th className="text-left py-4 px-6 font-bold text-gray-900">Activity</th>
                  <th className="text-center py-4 px-6 font-bold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user, index) => (
                  <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className={`${getAvatarColor(index)} w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shadow-md`}>
                          {user.avatar}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{user.name}</p>
                          <p className="text-sm text-gray-500">Joined {user.joinDate}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{user.email}</p>
                        <p className="text-sm text-gray-500">{user.phone}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 ${getRoleBadgeColor(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 flex items-center gap-1 w-fit ${getStatusColor(user.status)}`}>
                        <span className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-green-500' : 'bg-gray-500'}`}></span>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-gray-900">{user.orders} Orders</p>
                        <p className="text-sm text-primary font-bold">{user.spent}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex justify-center gap-2">
                        <button className="p-2 hover:bg-primary/10 rounded-lg transition text-primary" title="View Profile">
                          <span className="material-symbols-outlined">visibility</span>
                        </button>
                        <button className="p-2 hover:bg-blue-50 rounded-lg transition text-blue-600" title="Edit">
                          <span className="material-symbols-outlined">edit</span>
                        </button>
                        <button className="p-2 hover:bg-yellow-50 rounded-lg transition text-yellow-600" title="Settings">
                          <span className="material-symbols-outlined">settings</span>
                        </button>
                        <button className="p-2 hover:bg-red-50 rounded-lg transition text-red-600" title="Delete">
                          <span className="material-symbols-outlined">delete</span>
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
      {filteredUsers.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-100">
          <span className="material-symbols-outlined text-8xl text-gray-300 mb-4">person_off</span>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No users found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
}
