export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "Coffee" | "Tea" | "Pastries" | "Sandwiches";
  image?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  customer: string;
  items: CartItem[];
  total: number;
  status: "Preparing" | "In Process" | "Waiting" | "Completed" | "Cancelled";
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "User";
  status: "Active" | "Inactive";
}
