"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HomeIcon,
  UsersIcon,
  CurrencyRupeeIcon,
  DocumentTextIcon,
  ChatBubbleLeftRightIcon,
  CalendarDaysIcon,
  BuildingOffice2Icon,
  ChartBarSquareIcon,
  ClockIcon,
  Cog6ToothIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

const menuSections = [
  {
    label: "Main",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: HomeIcon },
      { name: "Attendance", href: "/attendance", icon: ClockIcon },
      { name: "Employee Management", href: "/employees", icon: UsersIcon },
      { name: "Payroll Management", href: "/recruitment", icon: CurrencyRupeeIcon },
      { name: "Leave Management", href: "/leave-management", icon: CalendarDaysIcon },
      { name: "Organization Setup", href: "/reports", icon: BuildingOffice2Icon },
      { name: "Report", href: "/reports", icon: ChartBarSquareIcon },
    ],
  },
  {
    label: "AI Tools",
    items: [
      { name: "Resume Analyzer", href: "/resume", icon: MagnifyingGlassIcon },
      { name: "HR Chatbot", href: "/chatbot", icon: ChatBubbleLeftRightIcon, badge: "2" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[220px] min-h-screen h-screen sticky top-0 bg-[#1E2A3A] flex flex-col">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-white/[0.07]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-[7px] bg-amber-400 flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 16 16" fill="white" className="w-4 h-4">
              <rect x="2" y="2" width="5" height="5" rx="1" />
              <rect x="9" y="2" width="5" height="5" rx="1" />
              <rect x="2" y="9" width="5" height="5" rx="1" />
              <rect x="9" y="9" width="5" height="5" rx="1" opacity="0.45" />
            </svg>
          </div>
          <div>
            <p
              className="text-white text-[15px] font-semibold leading-tight tracking-tight"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              PeopleOS
            </p>
            <p className="text-white/30 text-[10px] uppercase tracking-widest mt-0.5">
              HRMS Platform
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}

      <nav className="flex-1 px-3 py-4 space-y-5">
        {menuSections.map((section) => (
          <div key={section.label}>
            <p
              className="text-[10px] text-white/25 uppercase tracking-[0.08em] px-2 mb-2"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              {section.label}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-2.5 px-2.5 py-[9px] rounded-lg text-[13.5px] transition-all duration-150 ${isActive
                          ? "bg-amber-400/[0.13] text-amber-400"
                          : "text-white/50 hover:text-white/80 hover:bg-white/[0.06]"
                        }`}
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      <Icon
                        className={`h-4 w-4 flex-shrink-0 ${isActive ? "text-amber-400" : "text-white/35"
                          }`}
                      />
                      <span className="flex-1">{item.name}</span>
                      {item.badge && (
                        <span
                          className="text-[10px] font-semibold bg-amber-400 text-[#1E2A3A] rounded-full px-1.5 py-0.5 leading-none"
                          style={{ fontFamily: "'Sora', sans-serif" }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Settings + User Footer */}
      <div className="px-3 pb-4 space-y-1 border-t border-white/[0.07] pt-3">
        <Link
          href="/settings"
          className="flex items-center gap-2.5 px-2.5 py-[9px] rounded-lg text-[13.5px] text-white/45 hover:text-white/75 hover:bg-white/[0.06] transition-all"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          <Cog6ToothIcon className="h-4 w-4 text-white/30" />
          Settings
        </Link>

        <div className="flex items-center gap-2.5 px-2.5 py-2 mt-1">
          <div
            className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center text-[#1E2A3A] text-xs font-bold flex-shrink-0"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            SR
          </div>
          <div className="flex-1 min-w-0">
            <p
              className="text-white text-[12.5px] font-medium truncate"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Siddharth R.
            </p>
            <p className="text-white/30 text-[11px]">HR Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}