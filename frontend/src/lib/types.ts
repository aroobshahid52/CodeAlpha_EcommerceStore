export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  phone?: string;
  address?: {
    street?: string;
    city?: string;
    postalCode?: string;
    country?: string;
  };
  createdAt?: string;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  image: string;
  brand?: string;
  rating: number;
  numReviews: number;
  isFeatured?: boolean;
  createdAt?: string;
}

export interface CartItem {
  product: string; // product id
  name: string;
  image: string;
  price: number;
  stock: number;
  qty: number;
}

export interface OrderItem {
  product: string | Product;
  name: string;
  image: string;
  price: number;
  qty: number;
  _id?: string;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface Order {
  _id: string;
  orderNumber: string;
  user: User | string;
  orderItems: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  itemsPrice: number;
  shippingPrice: number;
  taxPrice: number;
  totalPrice: number;
  isPaid: boolean;
  paidAt?: string;
  orderStatus: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  deliveredAt?: string;
  createdAt: string;
}

export interface AdminStats {
  totalProducts: number;
  totalOrders: number;
  totalUsers: number;
  totalRevenue: number;
  orderStats: {
    pending: number;
    processing: number;
    shipped: number;
    delivered: number;
  };
  recentOrders: Order[];
  lowStockProducts: Product[];
}
