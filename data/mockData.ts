import { MenuItem, Order, User } from "@/types";

export const menuItems: MenuItem[] = [
  // Coffee
  {
    id: "1",
    name: "Espresso",
    description: "Strong, concentrated coffee",
    price: 20000,
    category: "Coffee",
    image: "☕",
  },
  {
    id: "2",
    name: "Cappuccino",
    description: "Espresso with steamed milk and foam",
    price: 25000,
    category: "Coffee",
    image: "☕",
  },
  {
    id: "3",
    name: "Latte",
    description: "Espresso with steamed milk",
    price: 25000,
    category: "Coffee",
    image: "🥤",
  },
  {
    id: "4",
    name: "Americano",
    description: "Espresso diluted with hot water",
    price: 22000,
    category: "Coffee",
    image: "☕",
  },
  // Tea
  {
    id: "5",
    name: "Black Tea",
    description: "Classic black tea",
    price: 18000,
    category: "Tea",
    image: "🍵",
  },
  {
    id: "6",
    name: "Green Tea",
    description: "Refreshing green tea",
    price: 18000,
    category: "Tea",
    image: "🍵",
  },
  {
    id: "7",
    name: "Herbal Tea",
    description: "Caffeine-free herbal infusions",
    price: 20000,
    category: "Tea",
    image: "🍵",
  },
  {
    id: "8",
    name: "Chai Latte",
    description: "Spiced tea with milk",
    price: 28000,
    category: "Tea",
    image: "🥤",
  },
];

export const orders: Order[] = [
  {
    id: "#12345",
    customer: "Budi Santoso",
    items: [
      { ...menuItems[1], quantity: 2 },
      { ...menuItems[0], quantity: 1 },
    ],
    total: 75000,
    status: "Completed",
    date: "2024-11-06",
  },
  {
    id: "#12344",
    customer: "Citra Lestari",
    items: [{ ...menuItems[2], quantity: 2 }],
    total: 50000,
    status: "Preparing",
    date: "2024-11-06",
  },
  {
    id: "#12343",
    customer: "Dewi Anggraini",
    items: [
      { ...menuItems[3], quantity: 1 },
      { ...menuItems[4], quantity: 2 },
    ],
    total: 120000,
    status: "Completed",
    date: "2024-11-06",
  },
  {
    id: "#12342",
    customer: "Eko Prasetyo",
    items: [{ ...menuItems[0], quantity: 1 }],
    total: 45000,
    status: "Cancelled",
    date: "2024-11-05",
  },
];

export const users: User[] = [
  {
    id: "1",
    name: "Budi Santoso",
    email: "budi.santoso@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: "2",
    name: "Citra Lestari",
    email: "citra.lestari@example.com",
    role: "User",
    status: "Active",
  },
  {
    id: "3",
    name: "Eko Prasetyo",
    email: "eko.prasetyo@example.com",
    role: "User",
    status: "Inactive",
  },
  {
    id: "4",
    name: "Dewi Anggraini",
    email: "dewi.anggraini@example.com",
    role: "User",
    status: "Active",
  },
];
