"use client";

import { useState } from "react";

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("Filter by Role");

  const users = [
    {
      id: 1,
      name: "Budi Santoso",
      email: "budi.santoso@example.com",
      role: "Admin",
      status: "Active",
      avatar: "B",
    },
    {
      id: 2,
      name: "Citra Lestari",
      email: "citra.lestari@example.com",
      role: "User",
      status: "Active",
      avatar: "C",
    },
    {
      id: 3,
      name: "Eko Prasetyo",
      email: "eko.prasetyo@example.com",
      role: "User",
      status: "Inactive",
      avatar: "E",
    },
    {
      id: 4,
      name: "Dewi Anggraini",
      email: "dewi.anggraini@example.com",
      role: "User",
      status: "Active",
      avatar: "D",
    },
  ];

  const getStatusColor = (status: string) => {
    return status === "Active"
      ? "bg-green-100 text-green-700 border-green-200"
      : "bg-yellow-100 text-yellow-700 border-yellow-200";
  };

  const getAvatarColor = (index: number) => {
    const colors = [
      "bg-blue-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-indigo-500",
      "bg-teal-500",
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="space-y-8">
      {/* User List */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-primary/10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h2 className="text-xl font-bold text-primary">User Management</h2>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary/60">
                search
              </span>
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-64 pl-10 pr-4 py-2 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
              />
            </div>
            
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-4 py-2 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
            >
              <option>Filter by Role</option>
              <option>Admin</option>
              <option>User</option>
            </select>
            
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition shadow-md">
              <span className="material-symbols-outlined">add</span>
              New User
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary/20">
                <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">User</th>
                <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Email</th>
                <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Role</th>
                <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Status</th>
                <th className="text-center py-3 px-4 font-semibold text-text-light text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user.id} className="border-b border-primary/5 hover:bg-primary/5 transition">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full ${getAvatarColor(index)} flex items-center justify-center text-white font-bold`}>
                        {user.avatar}
                      </div>
                      <span className="font-medium text-text-light">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-text-light/80">{user.email}</td>
                  <td className="py-4 px-4">
                    <select className="px-3 py-1 rounded-lg border border-primary/30 bg-white text-text-light text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition">
                      <option selected={user.role === "Admin"}>Admin</option>
                      <option selected={user.role === "User"}>User</option>
                    </select>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(user.status)}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex justify-center gap-2">
                      <button className="p-2 hover:bg-primary/10 rounded-lg transition text-primary" title="Edit User">
                        <span className="material-symbols-outlined text-xl">edit</span>
                      </button>
                      <button 
                        className={`p-2 hover:bg-yellow-100 rounded-lg transition ${
                          user.status === "Active" ? "text-yellow-600" : "text-green-600"
                        }`}
                        title={user.status === "Active" ? "Block User" : "Activate User"}
                      >
                        <span className="material-symbols-outlined text-xl">
                          {user.status === "Active" ? "block" : "check_circle"}
                        </span>
                      </button>
                      <button className="p-2 hover:bg-red-100 rounded-lg transition text-red-600" title="Delete User">
                        <span className="material-symbols-outlined text-xl">delete</span>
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
          <p className="text-sm text-text-light/70">Showing 1 to 4 of 25 users</p>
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
