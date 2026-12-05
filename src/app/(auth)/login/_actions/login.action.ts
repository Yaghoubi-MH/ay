"use server";

import { setFlash } from "@/lib/flash";
import { saveSession } from "@/lib/session";
import { LoginService } from "@/services/auth.service";
import { type AuthState } from "@/types/auth";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { redirect } from "next/navigation";

export async function loginAction(_prevState: AuthState, formData: FormData): Promise<AuthState> {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  try {
    const data = await LoginService(username, password);

    saveSession(data);
    await setFlash("خوش آمدید", "success");

    redirect("/");
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }
    if (error instanceof Error) {
      return { error: error.message };
    }
    return { error: "خطای ناشناخته" };
  }
}
