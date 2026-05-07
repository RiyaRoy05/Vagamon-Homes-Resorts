"use client";

import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="relative min-h-screen flex items-start md:items-center justify-center px-4 py-20 md:py-0 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: "url('/auth/login-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-green-900/40"></div>
      <div className="relative w-full max-w-md bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.15)] p-8 z-10 my-8 md:my-0">
        <div className="text-center mb-6">
          <p className="text-sm text-green-700 font-semibold mb-1">
            Vagamon Homes & Resorts
          </p>

          <h1 className="text-2xl font-bold text-gray-900">
            Create Your Account
          </h1>

          <div className="w-12 h-1 bg-green-600 mx-auto mt-3 rounded"></div>

          <p className="text-gray-600 mt-3">
            Register to explore more properties and resorts
          </p>
        </div>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Your full name"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Create a password"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm your password"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <button
            type="submit"
            className="w-full mt-2 bg-green-700 hover:bg-green-800 active:scale-[0.98] text-white py-3 rounded-md font-medium transition-all"
          >
            Register
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-green-700 font-medium hover:underline"
          >
            Login
          </Link>
        </div>

      </div>
    </main>
  );
}
