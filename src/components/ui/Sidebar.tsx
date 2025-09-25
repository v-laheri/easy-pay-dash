// src/components/Sidebar.tsx
import { Home, FileText, Users, Settings } from "lucide-react";

const menu = [
  { label: "Dashboard", icon: Home },
  { label: "KYC Document", icon: FileText },
  { label: "Employees", icon: Users },
  { label: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r flex flex-col">
      <div className="h-16 flex items-center justify-center font-bold text-lg border-b">
        Easy Paypack
      </div>
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-2">
          {menu.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer"
            >
              <item.icon className="h-5 w-5 text-gray-500" />
              {item.label}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
