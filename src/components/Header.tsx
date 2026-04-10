"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🌿</span>
            <div className="leading-tight">
              <div className="font-bold text-stone-900 text-lg tracking-tight">
                Shower Prints Co.
              </div>
              <div className="text-xs text-stone-500 -mt-0.5">
                Gender-neutral printables
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/shop"
              className="text-stone-600 hover:text-stone-900 font-medium transition-colors"
            >
              Shop All Games
            </Link>
            <Link
              href="/how-it-works"
              className="text-stone-600 hover:text-stone-900 font-medium transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/shop"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors text-sm"
            >
              Browse $10 Games →
            </Link>
          </nav>

          <button
            className="md:hidden p-2 rounded text-stone-600"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-stone-100 py-3 flex flex-col gap-2">
            <Link
              href="/shop"
              className="px-2 py-2 text-stone-700 font-medium"
              onClick={() => setMenuOpen(false)}
            >
              Shop All Games
            </Link>
            <Link
              href="/how-it-works"
              className="px-2 py-2 text-stone-700 font-medium"
              onClick={() => setMenuOpen(false)}
            >
              How It Works
            </Link>
            <Link
              href="/shop"
              className="px-2 py-2 text-emerald-700 font-semibold"
              onClick={() => setMenuOpen(false)}
            >
              Browse $10 Games →
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
