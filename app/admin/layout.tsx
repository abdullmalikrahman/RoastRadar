"use client";

import AdminSidebar from "@/components/AdminSidebar";
import { usePathname } from "next/navigation";

const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/menu": "Menu Management",
  "/admin/orders": "Order Management",
  "/admin/users": "User Management",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const pageTitle = pageTitles[pathname] || "Admin";

  // Return full page layout without inheriting Header/Footer from root
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
      </head>
      <body className="antialiased bg-background-light font-display text-text-light">
        <div className="flex h-screen bg-background-light overflow-hidden">
          <AdminSidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Admin Header */}
            <header className="bg-white/50 border-b border-primary/20 px-8 py-5 flex justify-between items-center sticky top-0 z-10 backdrop-blur-sm flex-shrink-0">
              <h1 className="text-3xl font-bold text-primary">{pageTitle}</h1>
              <div className="flex items-center gap-4">
                <button className="relative p-2 hover:bg-primary/10 rounded-full transition">
                  <span className="material-symbols-outlined text-text-light">notifications</span>
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <button className="p-2 hover:bg-primary/10 rounded-full transition">
                  <span className="material-symbols-outlined text-text-light">dark_mode</span>
                </button>
              </div>
            </header>
            
            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
