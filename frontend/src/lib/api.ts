import { Product, Order, AdminStats, User } from './types';

export const getApiBase = (): string => {
  let url = process.env.NEXT_PUBLIC_API_URL;
  if (!url) {
    // In local development, fall back to localhost Express server
    url = 'http://localhost:5000/api';
  }
  // Remove any trailing slashes for clean endpoint concatenation
  return url.replace(/\/+$/, '');
};

// Helper for making typed fetch requests
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; data?: T; count?: number; total?: number; message?: string }> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('codealpha_token') : null;
  const apiBase = getApiBase();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${apiBase}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || `Request failed with status ${res.status}`);
    }

    return data;
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Something went wrong with the network request',
    };
  }
}

export const api = {
  // Products
  getProducts: async (params?: {
    keyword?: string;
    category?: string;
    sort?: string;
    featured?: boolean;
    minPrice?: number;
    maxPrice?: number;
  }) => {
    const query = new URLSearchParams();
    if (params?.keyword) query.set('keyword', params.keyword);
    if (params?.category) query.set('category', params.category);
    if (params?.sort) query.set('sort', params.sort);
    if (params?.featured) query.set('featured', 'true');
    if (params?.minPrice) query.set('minPrice', params.minPrice.toString());
    if (params?.maxPrice) query.set('maxPrice', params.maxPrice.toString());

    const qs = query.toString() ? `?${query.toString()}` : '';
    return request<Product[]>(`/products${qs}`);
  },

  getProductById: async (id: string) => {
    return request<Product>(`/products/${id}`);
  },

  getCategories: async () => {
    return request<string[]>('/products/categories');
  },

  createProduct: async (productData: Partial<Product>) => {
    return request<Product>('/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  },

  updateProduct: async (id: string, productData: Partial<Product>) => {
    return request<Product>(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    });
  },

  deleteProduct: async (id: string) => {
    return request<{ message: string }>(`/products/${id}`, {
      method: 'DELETE',
    });
  },

  // Orders
  createOrder: async (orderData: any) => {
    return request<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  },

  getMyOrders: async () => {
    return request<Order[]>('/orders/myorders');
  },

  getOrderById: async (id: string) => {
    return request<Order>(`/orders/${id}`);
  },

  getAllOrders: async () => {
    return request<Order[]>('/orders');
  },

  updateOrderStatus: async (id: string, status: string) => {
    return request<Order>(`/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },

  // Admin
  getAdminStats: async () => {
    return request<AdminStats>('/admin/stats');
  },

  getAllUsers: async () => {
    return request<User[]>('/admin/users');
  },

  updateUserRole: async (id: string, role: 'user' | 'admin') => {
    return request<{ message: string; data: User }>(`/admin/users/${id}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role }),
    });
  },

  deleteUser: async (id: string) => {
    return request<{ message: string }>(`/admin/users/${id}`, {
      method: 'DELETE',
    });
  },

  // Auth Profile
  getProfile: async () => {
    return request<User>('/auth/profile');
  },

  updateProfile: async (data: Partial<User>) => {
    return request<User>('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
};
