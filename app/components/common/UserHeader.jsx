"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function UserHeader() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("vagamon_user");
    router.push("/");
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/user/real-estate" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="Vagamon Homes & Resorts"
            className="h-8 w-auto"
          />
          <span className="font-bold text-gray-900 hidden sm:block">
            Vagamon
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link
            href="/user/real-estate"
            className="text-gray-700 hover:text-green-700 transition"
          >
            Real Estate
          </Link>

          <Link
            href="/user/resorts"
            className="text-gray-700 hover:text-green-700 transition"
          >
            Hotel Booking
          </Link>

          <Link
            href="/user/wishlist"
            className="text-gray-700 hover:text-green-700 transition"
          >
            Wishlist
          </Link>

          <Link
            href="/user/profile"
            className="text-gray-700 hover:text-green-700 transition"
          >
            Profile
          </Link>

          <button 
            onClick={handleLogout}
            className="text-red-600 hover:text-red-700 font-bold ml-4"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
