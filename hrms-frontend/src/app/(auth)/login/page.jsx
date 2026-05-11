"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ✅ Check token on page load
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      router.replace("/");
    }
  }, [router]);

  // ✅ Login handler
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:7002/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      // ✅ Save token
      localStorage.setItem("token", data.data.token);

      // ✅ Redirect
      router.replace("/dashboard");

    } catch (err) {
      console.error(err.message);
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex items-center justify-center px-4">

      {/* Card */}
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-sm p-8">

        {/* Logo / Title */}
        <div className="mb-6 text-center">
          <h1 className="text-xl font-semibold text-[#1E2A3A]">
            PeopleOS
          </h1>

          <p className="text-sm text-slate-400 mt-1">
            HRMS Platform Login
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">

          {/* Email */}
          <div>
            <label className="text-sm text-slate-500">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="mt-1 w-full h-10 px-3 rounded-lg border border-gray-200 bg-[#FAFAF7] focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-slate-500">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="mt-1 w-full h-10 px-3 rounded-lg border border-gray-200 bg-[#FAFAF7] focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-500">
              <input
                type="checkbox"
                className="accent-amber-500"
              />
              Remember me
            </label>

            <button
              type="button"
              className="text-amber-500 hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full h-10 bg-amber-400 hover:bg-amber-500 text-white text-sm font-medium rounded-lg transition"
          >
            Sign in
          </button>

        </form>

        {/* Footer */}
        <p className="text-xs text-center text-slate-400 mt-6">
          © 2026 PeopleOS. All rights reserved.
        </p>

      </div>
    </div>
  );
}