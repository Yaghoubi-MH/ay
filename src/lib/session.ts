"use server";

import { type LoginResponse } from "@/types/auth";
import { cookies } from "next/headers";

export async function saveSession(data: LoginResponse) {
  const cookieStore = await cookies();

  cookieStore.set("access_token", data.access, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: new Date(data.expires_at),
    path: "/",
  });

  cookieStore.set("refresh_token", data.refresh, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
}

export async function getAccessToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get("access_token")?.value ?? null;
}

export async function clearSession() {
  const cookieStore = await cookies();

  cookieStore.delete("access_token");
  cookieStore.delete("refresh_token");
}
