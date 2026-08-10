import api from "@/services/api";

import type {
  CreateOrderPayload,
  CreateOrderResponse,
  Order,
  AdminOrder,
  PaginatedAdminOrdersResponse,
} from "@/types/order";

export const createOrder = async (
  payload: CreateOrderPayload,
): Promise<CreateOrderResponse> => {
  const response =
    await api.post<CreateOrderResponse>(
      "/orders",
      payload,
    );

  return response.data;
};

export interface PaginatedOrdersResponse {
  current_page: number;
  data: Order[];
  last_page: number;
  total: number;
}

export const getMyOrders =
  async (): Promise<PaginatedOrdersResponse> => {
    const response =
      await api.get<PaginatedOrdersResponse>(
        "/orders",
      );

    return response.data;
  };

export const getOrder = async (
  orderId: number,
): Promise<Order> => {
  const response = await api.get<{
    order: Order;
  }>(`/orders/${orderId}`);

  return response.data.order;
};

export const getAdminOrders = async (
  page = 1,
): Promise<PaginatedAdminOrdersResponse> => {
  const response =
    await api.get<PaginatedAdminOrdersResponse>(
      "/admin/orders",
      {
        params: {
          page,
        },
      },
    );

  return response.data;
};

export const getAdminOrder = async (
  orderId: number,
): Promise<AdminOrder> => {
  const response = await api.get<{
    order: AdminOrder;
  }>(`/admin/orders/${orderId}`);

  return response.data.order;
};

export const updateAdminOrderStatus = async (
  orderId: number,
  status: string,
): Promise<AdminOrder> => {
  const response = await api.patch<{
    message: string;
    order: AdminOrder;
  }>(
    `/admin/orders/${orderId}/status`,
    {
      status,
    },
  );

  return response.data.order;
};