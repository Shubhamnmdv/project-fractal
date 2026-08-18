"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/manager", label: "Manager" },
  { href: "/ise", label: "ISE" },
] as const;

export function ViewTabs() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-1 rounded-md bg-card-hover p-1">
      {TABS.map((tab) => {
        const isActive = pathname.startsWith(tab.href);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`rounded px-3 py-1 text-sm font-medium transition-colors ${
              isActive ? "bg-card text-primary shadow-sm" : "text-secondary hover:text-primary"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
