import { api } from "./client";

export interface OrderItem {
  id: number;
  productId: number;
  name: string;
  price: number;
  size: string;
  quantity: number;
  image: string;
}

export interface Order {
  id: number;
  orderNumber: string;
  userId?: number;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  country: string;
  city: string;
  street: string;
  apartment: string;
  postalCode: string;
  subtotal: number;
  total: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
}

export interface CreateOrderData {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  country: string;
  city: string;
  street: string;
  apartment: string;
  postalCode: string;
  items: { productId: number; size: string; quantity: number }[];
}

export interface CreateOrderResponse {
  orderNumber: string;
  subtotal: number;
  total: number;
}

export const ordersApi = {
  create: (data: CreateOrderData) =>
    api.post<CreateOrderResponse>("/orders", data),

  get: (number: string) => api.get<Order>(`/orders/${number}`),
};