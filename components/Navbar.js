"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";

const links = [
  { href: "/providers", label: "Providers" },
  { href: "/demand", label: "Group Demand" },
  { href: "/bookings", label: "My Requests" },
  { href: "/book", label: "Book" },
];

export default function Navbar() {
  const path = usePathname();
  const { compare } = useApp();
  return (
    <header className="sticky top-0 z-10 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="text-xl font-bold">🌾 HolaSeva</Link>
        <ul className="flex flex-wrap gap-1 text-sm">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={`block rounded-full px-3 py-1 ${path === href ? "bg-green-800 text-white" : "hover:bg-green-100"}`}>
                {label}
                {href === "/providers" && compare.length > 0 && ` (${compare.length})`}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
