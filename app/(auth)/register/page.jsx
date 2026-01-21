// "use client";

// import { useState } from "react";
// import AuthCard from "@/app/components/auth/AuthCard";
// import AuthInput from "@/app/components/auth/AuthInput";

// export default function RegisterPage() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e) => {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (form.password !== form.confirmPassword) {
//       alert("Passwords do not match");
//       return;
//     }

//     // TODO: call your backend API here
//     // Example: POST /api/auth/register (express)
//     console.log("Register payload:", form);
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
//       <AuthCard
//         title="Register"
//         subtitle="Create an account to start using EduConsult CRM"
//         footerText="Already have an account?"
//         footerLinkText="Login"
//         footerHref="/login"
//       >
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <AuthInput
//             label="Full Name"
//             name="name"
//             placeholder="Your name"
//             value={form.name}
//             onChange={handleChange}
//           />

//           <AuthInput
//             label="Email"
//             name="email"
//             type="email"
//             placeholder="Enter your email here"
//             value={form.email}
//             onChange={handleChange}
//           />

//           <AuthInput
//             label="Password"
//             name="password"
//             type="password"
//             placeholder="Create a password"
//             value={form.password}
//             onChange={handleChange}
//           />

//           <AuthInput
//             label="Confirm Password"
//             name="confirmPassword"
//             type="password"
//             placeholder="Re-enter password"
//             value={form.confirmPassword}
//             onChange={handleChange}
//           />

//           <button
//             type="submit"
//             className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition"
//           >
//             Create Account
//           </button>
//         </form>
//       </AuthCard>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // TODO: connect backend register here
    console.log(form);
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
          <p className="mt-1 text-sm text-gray-500">Create your account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto space-y-4">
          {/* Name */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Full Name
            </label>
            <input
              type="text"
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
              placeholder="John Smith"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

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

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
              placeholder="••••••••"
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full h-10 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
          >
            Create Account
          </button>

          {/* Bottom text */}
          <div className="text-center text-sm text-gray-500 pt-2">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-600 hover:underline">
              Sign In
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

