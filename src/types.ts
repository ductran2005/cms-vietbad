export interface Product {
  id: number;
  name: string;
  sku: string;
  brand: string;
  category: string;
  price: number;
  oldPrice: number;
  stock: number;
  sold: number;
  tag: string;
  status: string;
  imageUrl?: string;
  description?: string;
  weight?: string;
  balance?: string;
  stiffness?: string;
  maxTension?: string;
  swingweight?: string;
  length?: string;
  playStyle?: string;
  level?: string;
  tensionOptions?: string[];
}

export interface Order {
  id: string; // e.g., "#VB1048"
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerAvatar: string;
  address: string;
  date: string;
  time: string;
  productCount: number;
  paymentMethod: string;
  totalAmount: number;
  status: 'pending' | 'preparing' | 'shipping' | 'done' | 'cancel' | 'draft';
  products: {
    name: string;
    sku: string;
    quantity: number;
    options?: string;
    price: number;
  }[];
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  tag: 'VIP' | 'Khách mới' | 'Quay lại';
  ordersCount: number;
  totalSpent: number;
  lastPurchase: string;
  points: number;
}

export interface Promotion {
  id: number;
  code: string;
  title: string;
  description: string;
  type: 'percent' | 'amount' | 'freeship';
  value: number;
  usedCount: number;
  maxUses: number;
  expiryDays: number;
  status: 'done' | 'pending' | 'shipping' | 'cancel';
  startDate?: string;
  endDate?: string;
  applyTo?: string;
}

export interface ContentBlock {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  checked: boolean;
}

export interface Post {
  id: number;
  icon: string;
  title: string;
  excerpt: string;
  date: string;
  views: number;
  status: 'done' | 'draft';
}

export interface QuickPage {
  id: number;
  title: string;
  slug: string;
}

export interface Category {
  id: number;
  name: string;
  description: string;
  icon: string;
}
