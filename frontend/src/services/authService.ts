import api from "@/api/api";

import type {
  LoginData,
  LoginResponse,
  RegisterData,
  RegisterResponse,
} from "@/types/auth";

export const registerUser = async (
  data: RegisterData
): Promise<RegisterResponse> => {
  const response = await api.post<RegisterResponse>("/register", data);

  return response.data;
};

export const loginUser = async (
  data: LoginData
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/login", data);

  return response.data;
};

export const logoutUser = async (): Promise<void> => {
  await api.post("/logout");
};