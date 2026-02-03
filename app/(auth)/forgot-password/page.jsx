"use client";

import { useState } from "react";
import { apiFetch } from "@/app/lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [step, setStep] = useState(1);
  const [msg, setMsg] = useState("");

  async function handleForgot() {
    const data = await apiFetch("/api/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
    });

    setToken(data.token);
    setMsg("Reset token generated (check console)");
    setStep(2);
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl w-full max-w-md shadow">
        <h2 className="text-xl font-semibold mb-4">
          Forgot Password
        </h2>

        {/* {msg && <p className="text-sm text-green-600">{msg}</p>} */}

        {step === 1 && (
          <>
            <input
              placeholder="Enter your email"
              className="w-full border p-2 rounded-lg mt-3"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              onClick={handleForgot}
              className="w-full bg-blue-600 text-white py-2 rounded-lg mt-4"
            >
              Send Reset Token
            </button>
          </>
        )}

        {step === 2 && (
          <>
            {/* <p className="text-sm text-gray-500 mt-2">
              Token Generated (Testing Mode):
            </p>

            <p className="bg-gray-100 p-2 rounded mt-2 text-xs">
              {token}
            </p> */}

            <a
              href={`/reset-password?token=${token}`}
              className="block mt-4 text-blue-600 underline"
            >
              Reset Password Now →
            </a>
          </>
        )}
      </div>
    </div>
  );
}
