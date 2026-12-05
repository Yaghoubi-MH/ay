"use server";

import { type Flash } from "@/types/flash";
import { cookies } from "next/headers";

export async function setFlash(message: string, type: "success" | "error") {
  const cookieStore = await cookies();

  cookieStore.set("flash", JSON.stringify({ message, type }), {
    maxAge: 5,
  });
}

export async function getFlash(): Promise<Flash | null> {
  const cookieStore = await cookies();
  const flash = cookieStore.get("flash");

  if (!flash) {
    return null;
  }

  try {
    return JSON.parse(flash.value) as Flash;
  } catch {
    return null;
  }
}

export async function clearFlash() {
  const cookieStore = await cookies();
  cookieStore.delete("flash");
}
