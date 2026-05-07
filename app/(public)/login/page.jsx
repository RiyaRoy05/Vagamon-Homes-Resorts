"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    setTimeout(() => {
      if (email === "admin@gmail.com" && password === "admin@123") {
        localStorage.setItem("vagamon_admin", "true");
        router.push("/admin");
      } else if (email === "user@gmail.com" && password === "user@123") {
        localStorage.setItem("vagamon_user", JSON.stringify({ email }));
        router.push("/user");
      } else {
        setIsLoading(false);
        setError("Invalid email or password. Hint: admin@gmail.com / admin@123");
      }
    }, 1500);
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: "url('/auth/login-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-green-900/40"></div>

      <div className="relative w-full max-w-md bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.15)] p-8 z-10">
        
        <div className="text-center mb-6">
          <p className="text-sm text-green-700 font-semibold mb-1">
            Vagamon Homes & Resorts
          </p>

          <h1 className="text-2xl font-bold text-gray-900">
            Welcome Back
          </h1>

          <div className="w-12 h-1 bg-green-600 mx-auto mt-3 rounded"></div>

          <p className="text-gray-600 mt-3">
            Login to continue exploring Vagamon
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-md border border-red-100 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full bg-green-700 hover:bg-green-800 active:scale-[0.98] text-white py-3 rounded-md font-medium transition-all flex items-center justify-center gap-2 ${
              isLoading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {isLoading ? (
              <>
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link
            href="/register"
            className="text-green-700 font-medium hover:underline"
          >
            Register
          </Link>
        </div>

      </div>
    </main>
  );
}
