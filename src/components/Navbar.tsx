"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Package, PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    setRole(localStorage.getItem("role"));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/login");
  };

  return (
    <nav className="glass sticky top-0 z-50 shadow-sm border-b border-white/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Package className="w-6 h-6 text-primary" />
            <span className="font-extrabold text-xl tracking-tight gradient-text">ShipTrack</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-primary/80 hidden sm:inline-block bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
              {role === "Admin" ? "Admin Mode" : "Customer Mode"}
            </span>
            <Link
              href="/orders/create"
              className="flex items-center gap-2 text-sm font-semibold text-white bg-primary hover:bg-blue-700 shadow-lg shadow-primary/30 px-4 py-2 rounded-xl transition-all hover:scale-105 active:scale-95"
            >
              <PlusCircle className="w-4 h-4" /> New Order
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-2 rounded-xl transition-all"
            >
              <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
