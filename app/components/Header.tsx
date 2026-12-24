"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react"


function HeaderContent() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <div></div>
  );
}

export default function Header() {
  return (
    <Suspense fallback={<div className="h-[72px]" />}>
      <HeaderContent />
    </Suspense>
  );
}
