import { api } from "./client";
import type { Order } from "./orders";

export const meApi = {
  orders: () => api.get<Order[]>("/me/orders"),

  changePassword: (oldPassword: string, newPassword: string) =>
    api.patch<{ status: string }>("/me/password", {
      oldPassword,
      newPassword,
    }),
};