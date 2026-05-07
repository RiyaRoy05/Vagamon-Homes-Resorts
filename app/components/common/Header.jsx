"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is logged in (mock logic)
    const user = localStorage.getItem("vagamon_user");
    setIsLoggedIn(!!user);
  }, []);

  return (
    <header className="w-full border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto py-3 px-4 flex items-center justify-between">
        
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Vagamon Homes & Resorts"
            width={120}
            height={40}
            priority
          />
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/real-estate" className="text-sm font-semibold text-gray-600 hover:text-green-700">Real Estate</Link>
          <Link href="/resorts" className="text-sm font-semibold text-gray-600 hover:text-green-700">Resorts</Link>
          
          {isLoggedIn ? (
            <Link
              href="/user/real-estate"
              className="px-5 py-2 text-sm font-bold bg-green-700 text-white rounded-xl hover:bg-green-800 transition shadow-sm"
            >
              My Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-semibold text-gray-600 hover:text-green-700"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-5 py-2 text-sm font-bold bg-green-700 text-white rounded-xl hover:bg-green-800 transition shadow-sm"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-700 text-2xl focus:outline-none"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t bg-white px-4 py-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          <Link href="/real-estate" onClick={() => setMenuOpen(false)} className="text-gray-700 font-medium">Real Estate</Link>
          <Link href="/resorts" onClick={() => setMenuOpen(false)} className="text-gray-700 font-medium">Resorts</Link>
          <hr />
          {isLoggedIn ? (
            <Link
              href="/user/real-estate"
              onClick={() => setMenuOpen(false)}
              className="bg-green-700 text-white text-center py-3 rounded-xl font-bold"
            >
              My Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 font-medium"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setMenuOpen(false)}
                className="bg-green-700 text-white text-center py-3 rounded-xl font-bold"
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
