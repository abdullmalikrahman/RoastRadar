"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { icon: "dashboard", label: "Dashboard", href: "/admin" },
  { icon: "restaurant_menu", label: "Menu Management", href: "/admin/menu" },
  { icon: "shopping_bag", label: "Order Management", href: "/admin/orders" },
  { icon: "group", label: "User Management", href: "/admin/users" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-white/50 border-r border-primary/20 h-screen flex flex-col sticky top-0 left-0">
      <div className="p-6 border-b border-primary/20">
        <Link href="/admin" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
              <path d="M18.5 2h-13C4.12 2 3 3.12 3 4.5v15C3 20.88 4.12 22 5.5 22h13c1.38 0 2.5-1.12 2.5-2.5v-15C21 3.12 19.88 2 18.5 2zm-6.5 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
            </svg>
          </div>
          <span className="text-primary text-xl font-bold">Kafé Admin</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-primary text-white shadow-md"
                  : "text-text-light hover:bg-primary/10"
              }`}
            >
              <span className="material-symbols-outlined text-2xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-primary/20">
        <div className="flex items-center gap-3 p-3 bg-background-dark rounded-lg">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
            A
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-white text-sm">Admin</div>
            <Link href="/" className="text-xs text-primary hover:underline">
              Logout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
