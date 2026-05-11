"use client";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import {
  BellIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import {
  UserCircleIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";

const pageTitles = {
  "/": { title: "Dashboard", subtitle: "Welcome back, Siddharth" },
  "/employees": { title: "Employees", subtitle: "Manage your workforce" },
  "/recruitment": { title: "Recruitment", subtitle: "Track open positions" },
  "/resume": { title: "Resume Analyzer", subtitle: "AI-powered screening" },
  "/chatbot": { title: "HR Chatbot", subtitle: "AI assistant" },
  "/attendance": { title: "Attendance", subtitle: "Track & manage leaves" },
  "/reports": { title: "Reports", subtitle: "Analytics & insights" },
  "/settings": { title: "Settings", subtitle: "Account & preferences" },
};

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const page = pageTitles[pathname] ?? { title: "PeopleOS", subtitle: "" };

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // close dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (!dropdownRef.current?.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token"); // ✅ REMOVE TOKEN
    router.replace("/login"); // ✅ use replace
  };

  return (
    <header className="h-[60px] bg-white border-b border-gray-100 flex items-center px-6 gap-4">

      {/* Page Identity */}
      <div className="flex-1 min-w-0">
        <h1 className="text-[15px] font-semibold text-[#1E2A3A]">
          {page.title}
        </h1>
        {page.subtitle && (
          <p className="text-[12px] text-slate-400 mt-0.5 hidden sm:block">
            {page.subtitle}
          </p>
        )}
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 bg-[#FAFAF7] border border-gray-200 rounded-lg px-3 h-[36px] w-52">
        <MagnifyingGlassIcon className="h-[14px] w-[14px] text-slate-400" />
        <input
          type="text"
          placeholder="Search..."
          className="flex-1 bg-transparent text-[13px] outline-none"
        />
      </div>

      {/* Bell */}
      <button className="relative w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center">
        <BellIcon className="h-[18px] w-[18px] text-slate-500" />
      </button>

      {/* Divider */}
      <div className="h-6 w-px bg-gray-200" />

      {/* User Menu */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2.5 hover:bg-gray-50 rounded-lg px-2 py-1.5"
        >
          <div className="w-8 h-8 rounded-full bg-[#1E2A3A] flex items-center justify-center text-white text-xs font-bold">
            SR
          </div>

          <div className="text-left hidden md:block">
            <p className="text-[13px] font-medium text-[#1E2A3A]">
              Siddharth R.
            </p>
            <p className="text-[11px] text-slate-400">HR Admin</p>
          </div>

          <ChevronDownIcon className="h-3.5 w-3.5 text-slate-400 hidden md:block" />
        </button>

        {open && (
          <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-200 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] py-2 z-50 animate-in fade-in zoom-in-95">

            {/* User Info */}
            <div className="px-4 py-3 border-b border-gray-100">
              <p className="text-sm font-semibold text-[#1E2A3A]">
                Siddharth R.
              </p>
              <p className="text-xs text-slate-400">siddharth@email.com</p>
            </div>

            {/* Menu Items */}
            <div className="py-1">

              <button className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition">
                <UserCircleIcon className="w-4 h-4 text-gray-400" />
                My Profile
              </button>

              <button className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition">
                <Cog6ToothIcon className="w-4 h-4 text-gray-400" />
                Account Settings
              </button>

            </div>

            {/* Divider */}
            <div className="border-t border-gray-100 my-1" />

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition"
            >
              <ArrowRightOnRectangleIcon className="w-4 h-4" />
              Logout
            </button>

          </div>
        )}
      </div>
    </header>
  );
}