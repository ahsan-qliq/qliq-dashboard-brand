import type { LoginRequest, LoginResponse } from "@/types/influencer";
import { http } from "../client";



export const forgotPasswordApi = async (data: { email: string }) => {
  return http.post("/api/auth/forgot-password", data)
};

export const confirmForgotPasswordApi = async (data: {
  email: string;
  confirmationCode: string;
  newPassword: string;
}) => {
  return http.post("/api/auth/confirm-forgot-password", data)
};

export const loginApi = async (data: LoginRequest): Promise<LoginResponse> => {
    return http.post<LoginResponse>("/api/auth/login", data);
  };
