import AuthForm from "../_components/auth-form";
import { registerAction } from "./_actions/register.action";

export default function RegisterPage() {
  return (
    <div className="flex w-full flex-col gap-8 lg:mr-[3%] lg:w-[38%] lg:p-0">
      <h1 className="text-center font-heading text-heading-md text-text-primary">عین الحیاة</h1>
      <AuthForm action={registerAction} submitText="ثبت نام" register={true} />
    </div>
  );
}
