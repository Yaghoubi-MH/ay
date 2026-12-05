"use client";

import SubmitButton from "@/components/form/submit-button";
import Input from "@/components/input/input";
import { showToast } from "@/lib/toaster";
import Link from "next/link";
import { useActionState, useEffect } from "react";

type AuthState = { error?: string } | null;

interface Props {
  action: (prevState: AuthState, formData: FormData) => Promise<AuthState>;
  submitText: string;
  register: boolean;
}

export default function AuthForm({ action, submitText, register }: Props) {
  const [state, formAction] = useActionState(action, null);

  useEffect(() => {
    if (state?.error) {
      showToast.error(state.error);
    }
  }, [state]);

  return (
    <form action={formAction} className="flex-col-center w-full gap-2xl">
      <Input name="username" type="text" placeholder="نام کاربری" required />
      <Input name="password" type="password" placeholder="رمز عبور" required />
      <SubmitButton className="w-full">{submitText}</SubmitButton>
      <div className="text-xs font-bold">
        <span className="text-text-gray">
          {register ? "حساب کاربری دارید؟ " : " حساب کاربری ندارید؟ "}
        </span>
        <Link
          href={register ? "login" : "register"}
          className="cursor-pointer text-components-link"
        >
          {register ? "وارد شوید" : " ایجاد حساب کاربری"}
        </Link>
      </div>
    </form>
  );
}
