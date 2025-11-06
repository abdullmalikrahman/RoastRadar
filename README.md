# RoastRadar - Premium Café Website

![RoastRadar Logo](public/logo.png)

RoastRadar adalah website modern untuk kafe yang menyediakan pengalaman pemesanan online lengkap dengan panel admin untuk manajemen.

## 🌟 Fitur Utama

### Halaman User
- **Home Page** - Landing page dengan informasi kafe dan menu unggulan
- **Menu Page** - Daftar lengkap menu dengan filter kategori (Coffee, Tea, Pastries, Sandwiches)
- **Cart Page** - Keranjang belanja dengan perhitungan otomatis
- **Order Confirmation** - Konfirmasi pesanan dengan detail lengkap
- **About Us** - Cerita dan perjalanan RoastRadar
- **Contact Page** - Form kontak dan informasi lokasi

### Panel Admin
- **Dashboard** - Overview statistik penjualan, pesanan, dan pelanggan
- **Menu Management** - CRUD untuk item menu
- **Order Management** - Kelola dan update status pesanan
- **User Management** - Kelola data pengguna dan role

## 🛠️ Teknologi

- **Next.js 14** - React framework dengan App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - State management

## 📦 Instalasi

1. Clone repository:
\`\`\`bash
git clone https://github.com/abdullmalikrahman/RoastRadar.git
cd RoastRadar
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Jalankan development server:
\`\`\`bash
npm run dev
\`\`\`

4. Buka browser dan akses:
\`\`\`
http://localhost:3000
\`\`\`

## 🚀 Build untuk Production

\`\`\`bash
npm run build
npm start
\`\`\`

## 📁 Struktur Project

\`\`\`
RoastRadar/
├── app/
│   ├── admin/              # Admin panel pages
│   │   ├── menu/          # Menu management
│   │   ├── orders/        # Order management
│   │   ├── users/         # User management
│   │   ├── layout.tsx     # Admin layout
│   │   └── page.tsx       # Dashboard
│   ├── about/             # About page
│   ├── cart/              # Shopping cart
│   ├── contact/           # Contact page
│   ├── menu/              # Menu page
│   ├── order-confirmation/ # Order confirmation
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── Header.tsx         # Header component
│   ├── Footer.tsx         # Footer component
│   ├── AdminSidebar.tsx   # Admin sidebar
│   └── MenuCard.tsx       # Menu item card
├── data/
│   └── mockData.ts        # Mock data for demo
├── types/
│   └── index.ts           # TypeScript types
└── public/                # Static assets
\`\`\`

## 🎨 Color Palette

- **Primary**: `#D97841` (Orange)
- **Dark**: `#3D2516` (Dark Brown)
- **Cream**: `#FFF8F0` (Light Cream)

## 📱 Halaman Website

### User Pages
- `/` - Home
- `/menu` - Menu
- `/cart` - Shopping Cart
- `/order-confirmation` - Order Confirmation
- `/about` - About Us
- `/contact` - Contact

### Admin Pages
- `/admin` - Dashboard
- `/admin/menu` - Menu Management
- `/admin/orders` - Order Management
- `/admin/users` - User Management

## 🔐 Demo Admin Access

Akses admin panel di `/admin` untuk melihat fitur management.

## 📝 Catatan Pengembangan

Website ini menggunakan mock data untuk demo. Untuk implementasi production, integrasikan dengan:
- Backend API (REST/GraphQL)
- Database (PostgreSQL, MongoDB, dll)
- Authentication system (NextAuth, Clerk, dll)
- Payment gateway
- File storage untuk images

## 🤝 Kontribusi

Silakan fork repository ini dan buat pull request untuk kontribusi.

## 📄 License

© 2024 RoastRadar. All Rights Reserved.

## 👨‍💻 Developer

Developed with ❤️ by the RoastRadar Team
