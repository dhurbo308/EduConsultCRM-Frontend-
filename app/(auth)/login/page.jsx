// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { GraduationCap } from "lucide-react";

// export default function LoginPage() {
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//     remember: false,
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // TODO: connect backend login here
//     console.log(form);
//   };

//   return (
//     <div className="min-h-screen w-full bg-[#EAF0FF] flex items-center justify-center p-4">
//       <div className="w-full max-w-3xl bg-white rounded-2xl shadow-sm border border-gray-100 px-6 py-10 sm:px-12">
//         {/* Top icon */}
//         <div className="flex flex-col items-center text-center">
//           <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
//             <GraduationCap className="text-white" size={28} />
//           </div>

//           <h1 className="mt-4 text-2xl font-semibold text-gray-900">
//             EduConsult CRM
//           </h1>
//           <p className="mt-1 text-sm text-gray-500">Sign in to your account</p>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto space-y-4">
//           {/* Email */}
//           <div>
//             <label className="block text-xs font-medium text-gray-600 mb-1">
//               Email
//             </label>
//             <input
//               type="email"
//               className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
//               placeholder="john@example.com"
//               value={form.email}
//               onChange={(e) => setForm({ ...form, email: e.target.value })}
//               required
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block text-xs font-medium text-gray-600 mb-1">
//               Password
//             </label>
//             <input
//               type="password"
//               className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
//               placeholder="••••••••"
//               value={form.password}
//               onChange={(e) => setForm({ ...form, password: e.target.value })}
//               required
//             />
//           </div>

//           {/* Remember + Forgot */}
//           <div className="flex items-center justify-between">
//             <label className="flex items-center gap-2 text-sm text-gray-600 select-none">
//               <input
//                 type="checkbox"
//                 className="h-4 w-4 rounded border-gray-300"
//                 checked={form.remember}
//                 onChange={(e) => setForm({ ...form, remember: e.target.checked })}
//               />
//               Remember me
//             </label>

//             <Link
//               href="#"
//               className="text-sm text-blue-600 hover:underline"
//             >
//               Forgot password?
//             </Link>
//           </div>

//           {/* Submit */}
//           <button
//             type="submit"
//             className="w-full h-10 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
//           >
//             Sign In
//           </button>

//           {/* Bottom text */}
//           <div className="text-center text-sm text-gray-500 pt-2">
//             Don&apos;t have an account?{" "}
//             <Link href="/register" className="text-blue-600 hover:underline">
//               Contact Administrator
//             </Link>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }
"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { apiFetch } from "@/app/lib/api";

export default function LoginPage() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      // ✅ cookie token saved automatically (HttpOnly)
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#EAF0FF] flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-sm border border-gray-100 px-6 py-10 sm:px-12">
        {/* Top icon */}
        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
            <GraduationCap className="text-white" size={28} />
          </div>

          <h1 className="mt-4 text-2xl font-semibold text-gray-900">
            EduConsult CRM
          </h1>
          <p className="mt-1 text-sm text-gray-500">Sign in to your account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto space-y-4">
          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
              placeholder="john@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-gray-600 select-none">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300"
                checked={form.remember}
                onChange={(e) => setForm({ ...form, remember: e.target.checked })}
              />
              Remember me
            </label>

            <Link href="#" className="text-sm text-blue-600 hover:underline">
              Forgot password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-10 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          {/* Bottom text */}
          <div className="text-center text-sm text-gray-500 pt-2">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-blue-600 hover:underline">
              Contact Administrator
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
