// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { Settings, X } from "lucide-react";
// import { GraduationCap } from "lucide-react";
// import {
//   LayoutDashboard,
//   Users,
//   FileText,
//   Plane,
//   CreditCard,
//   BarChart3,
//   LogOut
  
// } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { apiFetch } from "@/app/lib/api";

// export default function Sidebar({ open = false, onClose = () => {} }) {
//   const pathname = usePathname();
//   const router = useRouter();
//   const handleLogout = async () => {
//     try {
//       await apiFetch("/api/auth/logout", {
//         method: "POST",
//       });

//       onClose?.();            // close mobile drawer
//       router.replace("/login");
//       router.refresh();       // clears cached server state
//     } catch (err) {
//       console.error("Logout failed", err);
//     }
//   }

//   return (
//     <>
//       {/* Desktop sidebar */}
//       <aside className="hidden md:flex w-64 bg-white border-r border-gray-300 sticky top-0 h-screen flex-col">
//         <div className="flex  gap-2 mx-auto">
//         <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm my-auto">
//             <GraduationCap className="text-white" size={28} />
//         </div>
//         <div className="py-4 font-bold text-xl text-black">EduConsult CRM</div>

//         </div>

//         <nav className="space-y-1 px-3">
//           {menuItems.map((item) => {
//             const isActive =
//               pathname === item.href || pathname.startsWith(item.href + "/");

//               if (item.action === "logout") {
//                 return (
//                   <button
//                     key={item.label}
//                     onClick={handleLogout}
//                     className="flex w-full gap-3 px-3 py-2 rounded-md text-sm text-gray-600 hover:bg-gray-50"
//                   >
//                     <item.icon size={18} />
//                     {item.label}
//                   </button>
//                 );
//               }

//             return (
//               <Link
//                 key={item.label}
//                 href={item.href}
//                 className={`flex gap-3 block px-3 py-2 rounded-md text-sm transition ${
//                   isActive
//                     ? "bg-blue-50 text-blue-600 font-medium"
//                     : "text-gray-600 hover:bg-gray-50"
//                 }`}
//               >
//                 <item.icon size={18} />
//                 {item.label}
//               </Link>
//             );
//           })}
//         </nav>

//       </aside>

//       {/* Mobile drawer */}
//       <div
//         className={`md:hidden fixed inset-0 z-50 ${
//           open ? "pointer-events-auto" : "pointer-events-none"
//         }`}
//       >
//         {/* backdrop */}
//         <div
//           onClick={onClose}
//           className={`absolute inset-0 bg-black/40 transition ${
//             open ? "opacity-100" : "opacity-0"
//           }`}
//         />

//         {/* panel */}
//         <aside
//           className={`absolute left-0 top-0 h-full w-72 bg-white border-r transition-transform duration-200 ${
//             open ? "translate-x-0" : "-translate-x-full"
//           }`}
//         >
//           <div className="p-4 flex items-center justify-between border-b">
//             <div className="flex gap-2">
//                 <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm my-auto">
//                     <GraduationCap className="text-white" size={28} />
//                 </div>
//                 <div className="font-bold text-xl text-black">EduConsult CRM</div>

//             </div>
//             <button
//               onClick={onClose}
//               className="p-2 rounded-md border"
//               aria-label="Close menu"
//             >
//               <X size={18} />
//             </button>
//           </div>

//           <nav className="space-y-1 px-3 py-3">
//             {menuItems.map((item) => {
//               const isActive =
//                 pathname === item.href || pathname.startsWith(item.href + "/");

//               return (
//                 <Link
//                   key={item.label}
//                   href={item.href}
//                   onClick={onClose}
//                   className={`flex gap-3 block px-3 py-2 rounded-md text-sm transition ${
//                     isActive
//                       ? "bg-blue-50 text-blue-600 font-medium"
//                       : "text-gray-600 hover:bg-gray-50"
//                   }`}
//                 >
//                 <item.icon size={18} />

//                   {item.label}
//                 </Link>
//               );
//             })}
//           </nav>

          
//         </aside>
//       </div>
//     </>
//   );
// }

// const menuItems = [
//   { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
//   { label: "Students", href: "/students", icon: Users },
//   { label: "Applications", href: "/applications", icon: FileText },
//   { label: "Visa Processing", href: "/visa-processing", icon: Plane },
//   { label: "Payments", href: "/payments", icon: CreditCard },
//   { label: "Reports", href: "/reports", icon: BarChart3 },
//   { label: "Settings", href: "/settings", icon: Settings },
//   { label: "Logout", icon: LogOut },
// ];


"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { X, Settings, GraduationCap } from "lucide-react";
import {
  LayoutDashboard,
  Users,
  FileText,
  Plane,
  CreditCard,
  BarChart3,
  LogOut,
} from "lucide-react";
import { apiFetch } from "@/app/lib/api";

export default function Sidebar({ open = false, onClose = () => {} }) {
  const pathname = usePathname();
  const router = useRouter();

  // 🔴 LOGOUT HANDLER
  const handleLogout = async () => {
    try {
      await apiFetch("/api/auth/logout", {
        method: "POST",
      });

      onClose?.();               // close mobile drawer
      router.replace("/login");  // redirect to login
      router.refresh();          // clear cached auth state
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      {/* ================= Desktop Sidebar ================= */}
      <aside className="hidden md:flex w-64 bg-white border-r border-gray-300 sticky top-0 h-screen flex-col">
        <div className="flex gap-2 mx-auto py-4">
          <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm my-auto">
            <GraduationCap className="text-white" size={28} />
          </div>
          <div className="font-bold text-xl text-black">EduConsult CRM</div>
        </div>

        <nav className="space-y-1 px-3">
          {menuItems.map((item) => {
            const isActive =
              item.href &&
              (pathname === item.href ||
                pathname.startsWith(item.href + "/"));

            // 🔴 LOGOUT BUTTON
            if (item.action === "logout") {
              return (
                <button
                  key={item.label}
                  onClick={handleLogout}
                  className="flex w-full gap-3 px-3 py-2 rounded-md text-sm text-gray-600 hover:bg-gray-50"
                >
                  <item.icon size={18} />
                  {item.label}
                </button>
              );
            }

            // 🔵 NORMAL LINKS
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex gap-3 px-3 py-2 rounded-md text-sm transition ${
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

      {/* ================= Mobile Sidebar ================= */}
      <div
        className={`md:hidden fixed inset-0 z-50 ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={onClose}
          className={`absolute inset-0 bg-black/40 transition ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Panel */}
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
                item.href &&
                (pathname === item.href ||
                  pathname.startsWith(item.href + "/"));

              // 🔴 LOGOUT BUTTON
              if (item.action === "logout") {
                return (
                  <button
                    key={item.label}
                    onClick={handleLogout}
                    className="flex w-full gap-3 px-3 py-2 rounded-md text-sm text-gray-600 hover:bg-gray-50"
                  >
                    <item.icon size={18} />
                    {item.label}
                  </button>
                );
              }

              // 🔵 NORMAL LINKS
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className={`flex gap-3 px-3 py-2 rounded-md text-sm transition ${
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
  { label: "Logout", action: "logout", icon: LogOut },
];
