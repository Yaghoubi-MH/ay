import Sidebar from "@/components/sidebar/sidebar";
import React from "react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Sidebar />
      <main className="">{children}</main>
    </>
  );
}
