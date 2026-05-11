"use client";

import { LEAVE_TYPES } from "./shared/styles";

export default function LeaveBalance() {
  const total = LEAVE_TYPES.reduce((acc, t) => acc + t.balance, 0);

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-4 sticky top-6">
      <p className="text-[13px] font-semibold text-[#1E2A3A]">Leave Balance</p>
      <div className="space-y-3">
        {LEAVE_TYPES.map((type) => (
          <div key={type.value} className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-slate-500">{type.label}</span>
              <span className="text-[12px] font-semibold text-[#1E2A3A]">{type.balance} days</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-amber-400 transition-all"
                style={{ width: `${(type.balance / 15) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-[12px] text-slate-500">Total Available</span>
        <span className="text-[14px] font-bold text-[#1E2A3A]">{total} days</span>
      </div>
    </div>
  );
}