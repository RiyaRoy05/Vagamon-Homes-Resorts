"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b bg-white">
      <div className="max-w-7xl mx-auto py-2 px-4 flex items-center justify-between">
        
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Vagamon Homes & Resorts"
            width={100}
            height={30}
            priority
          />
        </Link>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-gray-700 hover:text-green-700"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-1.5 text-sm font-medium bg-green-700 text-white rounded hover:bg-green-800 transition"
          >
            Register
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-700 text-xl focus:outline-none"
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t bg-white px-4 py-3 flex flex-col gap-3">
          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="text-gray-700 hover:text-green-700"
          >
            Login
          </Link>
          <Link
            href="/register"
            onClick={() => setMenuOpen(false)}
            className="bg-green-700 text-white text-center py-2 rounded hover:bg-green-800"
          >
            Register
          </Link>
        </div>
      )}
    </header>
  );
}
