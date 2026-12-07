import { api } from "./client";

export interface AuthUser {
  id: number;
  email: string;
  username: string;
  role: string;
}

export interface Credentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  username: string;
  password: string;
}

export const authApi = {
  register: (c: RegisterData) => api.post<AuthUser>("/auth/register", c),
  login: (c: Credentials) => api.post<AuthUser>("/auth/login", c),
  logout: () => api.post<{ status: string }>("/auth/logout"),
  me: () => api.get<AuthUser>("/auth/me"),
};
