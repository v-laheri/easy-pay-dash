// src/components/Topbar.tsx
import { Bell, Search, Mic } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-16 flex items-center justify-between bg-white border-b px-6">
      <h1 className="text-xl font-semibold">Dashboard</h1>

      {/* Search */}
      <div className="relative w-1/3">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          className="w-full rounded-lg border px-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Icons */}
      <div className="flex items-center gap-4">
        <Mic className="h-5 w-5 text-gray-500 cursor-pointer" />
        <Bell className="h-5 w-5 text-gray-500 cursor-pointer" />
        <img
          src="https://via.placeholder.com/32"
          alt="Profile"
          className="h-8 w-8 rounded-full"
        />
      </div>
    </header>
  );
}
