"use client";

import Link from "next/link";

const navLinks = [
  { label: "What we do", href: "/#what-we-do" },
  { label: "FAQ", href: "/#faq" },
  { label: "Join waitlist", href: "/", cta: true },
];

export function Nav() {
  return (
    <nav
      className="fixed left-0 right-0 top-0 z-[100] mx-4 mt-4 rounded-xl border border-white/10 bg-[#030303]/95 shadow-lg backdrop-blur-md md:mx-6 md:mt-5"
      role="navigation"
      aria-label="Main"
    >
      <div className="flex h-14 items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link
          href="/"
          className="text-lg font-semibold text-white transition-opacity hover:opacity-90"
          aria-label="Usely home"
        >
          Usely
        </Link>
        <div className="flex items-center gap-1 sm:gap-3">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                item.cta
                  ? "rounded-lg bg-white px-3 py-2 text-sm font-semibold text-[#0a0a0a] transition hover:bg-[#e5e5e5] sm:px-4"
                  : "rounded-lg px-3 py-2 text-sm text-[#a0a0a0] transition hover:text-white sm:px-4"
              }
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
