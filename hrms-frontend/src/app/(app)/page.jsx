"use client";

import {
  UsersIcon,
  BriefcaseIcon,
  CalendarDaysIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";

const stats = [
  {
    title: "Total Employees",
    value: "128",
    icon: UsersIcon,
  },
  {
    title: "Open Positions",
    value: "12",
    icon: BriefcaseIcon,
  },
  {
    title: "Today Present",
    value: "94",
    icon: CalendarDaysIcon,
  },
  {
    title: "Reports Generated",
    value: "32",
    icon: ChartBarIcon,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">

      {/* Heading */}
      <div>
        <h2 className="text-lg font-semibold text-[#1E2A3A]">
          Dashboard Overview
        </h2>
        <p className="text-sm text-slate-400">
          Welcome back, here’s what’s happening today
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3 hover:shadow-sm transition"
            >
              <div className="w-10 h-10 rounded-lg bg-amber-400/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-amber-500" />
              </div>

              <div>
                <p className="text-xs text-slate-400">{item.title}</p>
                <p className="text-lg font-semibold text-[#1E2A3A]">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

        {/* Recent Activity */}
        <div className="xl:col-span-2 bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-[#1E2A3A] mb-4">
            Recent Activity
          </h3>

          <div className="space-y-3">
            {[
              "Rahul joined Marketing team",
              "New job posted: UI Designer",
              "Ankit applied for Developer role",
              "Payroll processed for April",
            ].map((item, i) => (
              <div
                key={i}
                className="text-sm text-slate-600 bg-[#FAFAF7] px-3 py-2 rounded-lg"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-[#1E2A3A] mb-4">
            Quick Actions
          </h3>

          <div className="space-y-2">
            <button className="w-full text-left px-3 py-2 rounded-lg bg-amber-400/10 text-amber-600 hover:bg-amber-400/20 text-sm transition">
              + Add Employee
            </button>

            <button className="w-full text-left px-3 py-2 rounded-lg bg-[#FAFAF7] hover:bg-gray-100 text-sm transition">
              + Post Job
            </button>

            <button className="w-full text-left px-3 py-2 rounded-lg bg-[#FAFAF7] hover:bg-gray-100 text-sm transition">
              Generate Report
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Attendance Summary */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-[#1E2A3A] mb-4">
            Attendance Summary
          </h3>

          <div className="space-y-2 text-sm text-slate-500">
            <p>Present: <span className="text-[#1E2A3A] font-medium">94</span></p>
            <p>Absent: <span className="text-[#1E2A3A] font-medium">12</span></p>
            <p>On Leave: <span className="text-[#1E2A3A] font-medium">22</span></p>
          </div>
        </div>

        {/* Recruitment Status */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-[#1E2A3A] mb-4">
            Recruitment Status
          </h3>

          <div className="space-y-2 text-sm text-slate-500">
            <p>Applications: <span className="font-medium text-[#1E2A3A]">54</span></p>
            <p>Shortlisted: <span className="font-medium text-[#1E2A3A]">18</span></p>
            <p>Interviews: <span className="font-medium text-[#1E2A3A]">9</span></p>
          </div>
        </div>

      </div>
    </div>
  );
}