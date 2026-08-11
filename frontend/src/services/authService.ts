import api from "@/services/api";

import type {
  LoginData,
  LoginResponse,
  RegisterData,
  RegisterResponse,
} from "@/types/auth";

export const registerUser = async (
  data: RegisterData,
): Promise<RegisterResponse> => {
  const response =
    await api.post<RegisterResponse>(
      "/register",
      data,
    );

  return response.data;
};

export const loginUser = async (
  data: LoginData,
): Promise<LoginResponse> => {
  const response =
    await api.post<LoginResponse>(
      "/login",
      data,
    );

  return response.data;
};

export const logoutUser =
  async (): Promise<void> => {
    await api.post("/logout");
  };

/* ================================
   RECUPERACIÓN DE CONTRASEÑA
================================ */

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  token: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface PasswordMessageResponse {
  message: string;
}

/**
 * Solicita un enlace para restablecer
 * la contraseña del usuario.
 */
export const forgotPassword = async (
  data: ForgotPasswordData,
): Promise<PasswordMessageResponse> => {
  const response =
    await api.post<PasswordMessageResponse>(
      "/forgot-password",
      data,
    );

  return response.data;
};

/**
 * Restablece la contraseña utilizando
 * el token enviado por Laravel.
 */
export const resetPassword = async (
  data: ResetPasswordData,
): Promise<PasswordMessageResponse> => {
  const response =
    await api.post<PasswordMessageResponse>(
      "/reset-password",
      data,
    );

  return response.data;
};