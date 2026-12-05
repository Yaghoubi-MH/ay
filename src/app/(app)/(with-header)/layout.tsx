import Header from "@/components/header/header";
import React from "react";

export default function WithHeaderLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="mb-20 md:mr-14 md:mb-0">{children}</div>
    </>
  );
}
