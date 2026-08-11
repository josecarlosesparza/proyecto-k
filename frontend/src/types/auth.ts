export interface Role {
  id: number;
  name: string;
}

export interface User {
  id: number;
  name: string;
  last_name?: string;
  email: string;
  role: Role;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface LoginResponse {
  message?: string;
  token: string;
  user: User;
}

export interface RegisterData {
  name: string;
  last_name?: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface RegisterResponse {
  message: string;
  token: string;
  user: User;
}

export type ValidationErrors = Record<
  string,
  string[]
>;