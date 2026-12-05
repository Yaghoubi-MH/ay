"use client";

import { logoutAction } from "@/app/_actions/logout.action";
import Button from "@/components/button/button";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  return (
    <form action={logoutAction}>
      <Button type="submit" className="gap-2">
        <LogOut size={16} />
        خروج
      </Button>
    </form>
  );
}
