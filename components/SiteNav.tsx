"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/portfolio";

export function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/90 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-center px-6">
        <div className="flex items-center gap-7 text-sm sm:gap-10">
          {navItems.map((item) => {
            const isActive =
              item.path === "/"
                ? pathname === "/"
                : pathname.startsWith(item.path);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative flex h-16 items-center transition-colors ${
                  isActive
                    ? "font-medium text-white"
                    : "text-white/55 hover:text-white"
                }`}
              >
                {item.label}

                {isActive && (
                  <span className="absolute bottom-0 left-1/2 h-0.5 w-5 -translate-x-1/2 bg-white" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}