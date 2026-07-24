export interface RegisterData {
  name: string;
  last_name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface Role {
  id: number;
  name: string;
}

export interface User {
  id: number;
  role_id: number;
  name: string;
  last_name: string;
  email: string;
  phone: string | null;
  address: string | null;
  role: Role;
}

export interface RegisterResponse {
  message: string;
  user: User;
}

export interface ValidationErrors {
  [field: string]: string[];
}

export interface LoginData {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: User;
}