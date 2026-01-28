"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Settings, X } from "lucide-react";
import { GraduationCap } from "lucide-react";
import {
  LayoutDashboard,
  Users,
  FileText,
  Plane,
  CreditCard,
  BarChart3,
  
} from "lucide-react";
export default function Sidebar({ open = false, onClose = () => {} }) {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-r border-gray-300 sticky top-0 h-screen flex-col">
        <div className="flex  gap-2 mx-auto">
        <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm my-auto">
            <GraduationCap className="text-white" size={28} />
        </div>
        <div className="py-4 font-bold text-xl text-black">EduConsult CRM</div>

        </div>

        <nav className="space-y-1 px-3">
          {menuItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex gap-3 block px-3 py-2 rounded-md text-sm transition ${
                  isActive
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

      </aside>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-0 z-50 ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* backdrop */}
        <div
          onClick={onClose}
          className={`absolute inset-0 bg-black/40 transition ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* panel */}
        <aside
          className={`absolute left-0 top-0 h-full w-72 bg-white border-r transition-transform duration-200 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="p-4 flex items-center justify-between border-b">
            <div className="flex gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm my-auto">
                    <GraduationCap className="text-white" size={28} />
                </div>
                <div className="font-bold text-xl text-black">EduConsult CRM</div>

            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-md border"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="space-y-1 px-3 py-3">
            {menuItems.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(item.href + "/");

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className={`flex gap-3 block px-3 py-2 rounded-md text-sm transition ${
                    isActive
                      ? "bg-blue-50 text-blue-600 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                <item.icon size={18} />

                  {item.label}
                </Link>
              );
            })}
          </nav>

          
        </aside>
      </div>
    </>
  );
}

const menuItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Students", href: "/students", icon: Users },
  { label: "Applications", href: "/applications", icon: FileText },
  { label: "Visa Processing", href: "/visa-processing", icon: Plane },
  { label: "Payments", href: "/payments", icon: CreditCard },
  { label: "Reports", href: "/reports", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings },
];

