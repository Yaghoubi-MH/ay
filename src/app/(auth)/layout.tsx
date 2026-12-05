import Image from "next/image";
import { type ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex-center relative min-h-screen">
      <div className="relative z-10 m-2xl flex h-[80vh] w-full items-center justify-center lg:w-2/3 lg:justify-start lg:border-6 lg:border-[#F7FaFC] lg:shadow-xl">
        {children}
      </div>
      <div className="absolute inset-0 hidden lg:block">
        <Image src="/assets/images/login_BG.png" alt="" fill className="" priority />
      </div>
    </div>
  );
}
