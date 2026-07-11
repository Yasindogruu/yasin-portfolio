"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/portfolio";

export function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isHomePage = pathname === "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        !isHomePage || !scrolled
          ? "border-b border-white/10 bg-[#181818]/90 backdrop-blur-xl"
          : "border-b border-white/10 bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-12 max-w-5xl items-center justify-center px-6">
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
                className={`relative flex h-8 items-center transition-colors ${
                  isActive
                    ? "font-medium text-white"
                    : "text-white/60 hover:text-white"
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