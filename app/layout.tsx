"use client";

import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePathname } from "next/navigation";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
      </head>
      <body className="antialiased bg-background-light dark:bg-background-dark font-display text-text-light dark:text-text-dark">
        {isAdminRoute ? (
          children
        ) : (
          <div className="relative flex min-h-screen w-full flex-col">
            <Header />
            {children}
            <Footer />
          </div>
        )}
      </body>
    </html>
  );
}
