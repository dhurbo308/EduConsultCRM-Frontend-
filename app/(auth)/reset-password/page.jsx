"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { apiFetch } from "@/app/lib/api";

export default function ResetPasswordPage() {
  const params = useSearchParams();
  const token = params.get("token");

  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  async function handleReset() {
    await apiFetch("/api/auth/reset-password", {
      method: "POST",
      body: JSON.stringify({
        token,
        newPassword: password,
      }),
    });

    setMsg("Password Reset Successful! You can login now.");
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl w-full max-w-md shadow">
        <h2 className="text-xl font-semibold mb-4">
          Reset Password
        </h2>

        {msg && <p className="text-green-600 text-sm">{msg}</p>}

        <input
          type="password"
          placeholder="Enter new password"
          className="w-full border p-2 rounded-lg"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleReset}
          className="w-full bg-blue-600 text-white py-2 rounded-lg mt-4"
        >
          Reset Password
        </button>
      </div>
    </div>
  );
}
