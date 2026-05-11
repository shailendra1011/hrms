"use client";

import { useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import SectionBasic     from "./sections/SectionBasic";
import SectionWork      from "./sections/SectionWork";
import SectionAddress   from "./sections/SectionAddress";
import SectionEmergency from "./sections/SectionEmergency";
import SectionBank      from "./sections/SectionBank";
import SectionSalary    from "./sections/SectionSalary";

const TABS = [
  { key: "basic",     label: "Basic Info",   icon: "👤" },
  { key: "work",      label: "Work",         icon: "💼" },
  { key: "address",   label: "Address",      icon: "🏠" },
  { key: "emergency", label: "Emergency",    icon: "🚨" },
  { key: "bank",      label: "Bank",         icon: "🏦" },
  { key: "salary",    label: "Salary",       icon: "💰" },
];

const SECTION_MAP = {
  basic:     SectionBasic,
  work:      SectionWork,
  address:   SectionAddress,
  emergency: SectionEmergency,
  bank:      SectionBank,
  salary:    SectionSalary,
};

export default function ViewEmployeeModal({ emp, onClose, onEdit }) {
  const [activeTab, setActiveTab] = useState("basic");
  const SectionContent = SECTION_MAP[activeTab];

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">

        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div>
            <h3 className="font-semibold text-[15px] text-[#1E2A3A]">Employee Details</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {emp.first_name} {emp.last_name} · {emp.employee_code}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {onEdit && (
              <button
                onClick={() => { onClose(); onEdit(emp); }}
                className="h-8 px-3 rounded-lg border border-amber-200 bg-amber-50 text-amber-700
                           text-[12px] font-medium hover:bg-amber-100 transition-colors"
              >
                Edit
              </button>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
            >
              <XMarkIcon className="h-4 w-4 text-slate-500" />
            </button>
          </div>
        </div>

        {/* TABS */}
        <div className="flex items-center gap-0 px-6 py-2 border-b border-gray-100 bg-[#FAFAF7] shrink-0 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-[11px] font-medium transition-all whitespace-nowrap
                ${activeTab === tab.key
                  ? "bg-amber-400 text-white"
                  : "text-slate-500 hover:bg-gray-100"}`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* BODY */}
        <div className="overflow-y-auto flex-1 p-6">
          <SectionContent emp={emp} />
        </div>

        {/* FOOTER */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-gray-100 bg-[#FAFAF7] shrink-0">
          <p className="text-[11px] text-slate-400">
            Joined {emp.joining_date
              ? new Date(emp.joining_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
              : "—"}
          </p>
          <button
            onClick={onClose}
            className="h-8 px-4 rounded-lg border border-gray-200 text-[12px] text-slate-600 hover:bg-gray-100 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}