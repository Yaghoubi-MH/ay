import { api } from "@/lib/api";
import { type LoginResponse } from "@/types/auth";

export async function LoginService(username: string, password: string): Promise<LoginResponse> {
  const formData = new FormData();

  formData.append("username", username);
  formData.append("password", password);

  return api.post<LoginResponse>("/api/login/", formData);
}

export async function registerService(
  username: string,
  password: string,
  email: string
): Promise<LoginResponse> {
  const formData = new FormData();

  formData.append("username", username);
  formData.append("email", email);
  formData.append("password", password);

  return api.post("/api/register/", formData);
}
