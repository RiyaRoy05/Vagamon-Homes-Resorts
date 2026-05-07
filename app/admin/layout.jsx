"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({ children }) {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/admin", icon: "📊" },
    { name: "Users Management", href: "/admin/users", icon: "👥" },
    { name: "Real Estate", href: "/admin/real-estate", icon: "🏠" },
    { name: "Resort Management", href: "/admin/resorts", icon: "🏨" },
    { name: "Settings", href: "/admin/settings", icon: "⚙️" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-green-900 text-white flex flex-col fixed h-full">
        <div className="p-6 text-xl font-bold border-b border-green-800">
          Admin Panel
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-green-700 text-white shadow-lg"
                    : "text-gray-300 hover:bg-green-800 hover:text-white"
                }`}
              >
                <span>{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-green-800">
          <button
            onClick={() => {
              localStorage.removeItem("vagamon_admin");
              window.location.href = "/";
            }}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:text-white transition"
          >
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <header className="bg-white h-16 flex items-center justify-between px-8 shadow-sm border-b border-gray-200 sticky top-0 z-10">
          <h2 className="text-lg font-semibold text-gray-700 uppercase tracking-wider">
            {navItems.find((n) => n.href === pathname)?.name || "Admin"}
          </h2>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-gray-900">Admin User</p>
              <p className="text-xs text-gray-500">Super Admin</p>
            </div>
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold ring-2 ring-green-100">
              A
            </div>
          </div>
        </header>

        <main className="p-8 flex-1">{children}</main>
      </div>
    </div>
  );
}
