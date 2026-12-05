"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "جستجو", href: "/" },
  { label: "احادیث موضوعی", href: "#" },
  { label: "تفاسیر آیات", href: "#" },
  { label: "تفسیر موضوعی", href: "#" },
];

export default function HeaderNav() {
  const pathname = usePathname();
  return (
    <nav className="flex w-full items-center justify-around text-xs md:text-sm lg:text-xl">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          className={`grow border-b-4 py-2 text-center transition-colors hover:text-components-button-surface-default ${
            pathname === link.href
              ? "border-b-2 border-components-button-surface-default font-bold text-components-button-surface-default"
              : "text-black"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
