"use client";

import { BookMarked, Bookmark, Download, Library, Save, Send, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { label: "همه احادیث", href: "/", icon: Library },
  { label: "احادیث من", href: "/my-narrations", icon: BookMarked },
  { label: "نشان شده ها", href: "/bookmarks", icon: Bookmark },
  { label: "ذخیره حدیث", href: "/saved", icon: Save },
  { label: "درخواست ها", href: "/requests", icon: Send },
  { label: "دانلود", href: "/download", icon: Download },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="group fixed right-0 bottom-0 left-0 z-50 flex-col bg-white shadow-[-17px_0_15px_-10px_rgba(0,0,0,0.7)] transition-[width] duration-300 ease-in-out hover:w-56 md:flex lg:top-[50%] lg:h-[80%] lg:w-14 lg:-translate-y-[50%]">
      <nav className="flex flex-row justify-between gap-1 lg:flex-col lg:pt-20">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={item.href === "/"}
              className={`flex items-center justify-between gap-3 px-3 py-3 transition-colors ${
                isActive
                  ? "border-b-4 border-components-button-surface-default bg-background-primary/20 font-bold lg:border-b-0 lg:border-l-4"
                  : "hover:bg-background-primary/10"
              }`}
            >
              <span className="hidden overflow-hidden whitespace-nowrap opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block">
                {item.label}
              </span>
              <Icon size={20} className="shrink-0 text-text-primary" />
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
