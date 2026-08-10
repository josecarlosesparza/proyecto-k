export interface CreateOrderItem {
  variant_id: number;
  quantity: number;
}

export interface CreateOrderPayload {
  shipping_name: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_state: string;
  shipping_postal_code: string;
  notes?: string | null;
  items: CreateOrderItem[];
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_variant_id: number;
  product_name: string;
  sku: string;
  size: string;
  color: string;
  unit_price: string;
  quantity: number;
  subtotal: string;
}

export interface Order {
  id: number;
  user_id: number;
  status: string;
  subtotal: string;
  shipping_cost: string;
  total: string;

  shipping_name: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_state: string;
  shipping_postal_code: string;

  notes: string | null;

  created_at: string;
  updated_at: string;

  items: OrderItem[];
}

export interface CreateOrderResponse {
  message: string;
  order: Order;
}

export interface OrderUser {
  id: number;
  name: string;
  last_name: string;
  email: string;
}

export interface AdminOrder extends Order {
  user: OrderUser;
}

export interface PaginatedAdminOrdersResponse {
  current_page: number;
  data: AdminOrder[];
  last_page: number;
  total: number;
}