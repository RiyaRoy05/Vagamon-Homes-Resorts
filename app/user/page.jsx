"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function UserDashboard() {
  const router = useRouter();

  useEffect(() => {
    router.push("/user/real-estate");
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-gray-500 animate-pulse">Loading your dashboard...</div>
    </div>
  );
}
