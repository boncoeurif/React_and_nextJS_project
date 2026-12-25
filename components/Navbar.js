"use client";

import { useState } from "react";
import Link from "next/link";

// A simple list of links. React needs a unique "key" for each item in a list.
const links = [
  { href: "/", label: "Home" },
  { href: "/subjects", label: "Subjects" },
  { href: "/practice", label: "Practice" },
  { href: "/quiz", label: "Quiz" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/login", label: "Login" },
];

export default function Navbar() {
  // state = a value that can change while the page is open
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="text-lg font-bold text-indigo-700">
          Smart School
        </Link>

        {/* On phones the menu button shows and hides the links */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded border border-slate-300 px-3 py-1 text-sm md:hidden"
        >
          Menu
        </button>

        <div
          className={`${
            menuOpen ? "flex" : "hidden"
          } w-full flex-col gap-2 md:flex md:w-auto md:flex-row md:items-center`}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded px-3 py-1 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
