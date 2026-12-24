"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

function HeaderContent() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="container sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="flex max-w-7xl items-center justify-between py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
            M
          </div>

          <span className="font-quicksand text-2xl font-bold tracking-tight text-gray-900">
            MyBrand<span className="text-blue-600">.</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`font-quicksand text-sm font-bold transition-colors ${
                pathname === link.href
                  ? "text-blue-600"
                  : "text-black hover:text-blue-600"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Get Started Button */}
        <Link
          href="/contact"
          className=" font-quicksand hidden rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md md:inline-flex"
        >
          Get Started →
        </Link>
      </div>
    </header>
  );
}

export default function Header() {
  return (
    <Suspense fallback={<div className="h-[72px]" />}>
      <HeaderContent />
    </Suspense>
  );
}
