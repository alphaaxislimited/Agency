const API_BASE = '/api';

interface OrderCustomer {
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

interface OrderItem {
  id?: number;
  product_id?: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  customizations?: Record<string, any>;
}

interface DeliveryInfo {
  method: 'pickup' | 'delivery';
  address?: string;
  city?: string;
  postalCode?: string;
  date?: string;
  timeSlot?: string;
  specialInstructions?: string;
}

interface PaymentInfo {
  method: string;
}

interface Totals {
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
}

interface CreateOrderRequest {
  customer: OrderCustomer;
  items: Array<{
    id?: string;
    name: string;
    quantity: number;
    price: number;
    customizations?: Record<string, any>;
  }>;
  delivery: DeliveryInfo;
  payment: PaymentInfo;
  totals: Totals;
}

interface OrderResponse {
  id: number;
  orderNumber: string;
  total: number;
  status: string;
}

interface Order {
  id: number;
  order_number: string;
  status: string;
  subtotal: number;
  delivery_fee: number;
  tax: number;
  total: number;
  delivery_method: string;
  delivery_address?: string;
  delivery_city?: string;
  delivery_postal?: string;
  delivery_date?: string;
  delivery_time?: string;
  special_instructions?: string;
  payment_method: string;
  created_at: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  items: OrderItem[];
}

interface DashboardStats {
  total_orders: number;
  completed_revenue: number;
  pending_revenue: number;
  average_order_value: number;
  recentOrders: Order[];
  statusCounts: Array<{ status: string; count: number; revenue: number }>;
}

class ApiService {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  async createOrder(orderData: CreateOrderRequest): Promise<{ success: boolean; order: OrderResponse }> {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getOrder(id: number): Promise<Order> {
    return this.request(`/orders/${id}`);
  }

  async getOrders(status?: string): Promise<Order[]> {
    const query = status ? `?status=${status}` : '';
    return this.request(`/orders${query}`);
  }

  async searchOrders(query: string): Promise<Order[]> {
    return this.request(`/orders/search/${encodeURIComponent(query)}`);
  }

  async updateOrderStatus(id: number, status: string): Promise<{ success: boolean; status: string }> {
    return this.request(`/orders/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  async getStats(): Promise<DashboardStats> {
    return this.request('/stats');
  }

  async checkHealth(): Promise<{ status: string; timestamp: string }> {
    return this.request('/health');
  }
}

export const api = new ApiService();
export type { Order, OrderResponse, DashboardStats, CreateOrderRequest };
