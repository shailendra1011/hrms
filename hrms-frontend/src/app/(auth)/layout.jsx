"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AuthLayout({ children }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      router.replace("/"); // already logged in → go dashboard
    } else {
      setChecking(false); // allow login page
    }
  }, []);

  //prevent flicker while checking
  if (checking) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAF7]">
      {children}
    </div>
  );
}