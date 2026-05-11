"use client";

import { useFormContext } from "react-hook-form";
import { LEAVE_TYPES } from "./shared/styles";

export default function LeaveTypeSelector() {
  const { register, watch, formState: { errors } } = useFormContext();
  const leaveType = watch("leave_type");

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-4">
      <p className="text-[13px] font-semibold text-[#1E2A3A]">Leave Type</p>
      <div className="grid grid-cols-3 gap-3">
        {LEAVE_TYPES.map((type) => (
          <label
            key={type.value}
            className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all
              ${leaveType === type.value
                ? "border-amber-400 bg-amber-50"
                : "border-gray-200 bg-[#FAFAF7] hover:border-gray-300"}`}
          >
            <input
              type="radio"
              value={type.value}
              {...register("leave_type", { required: "Please select a leave type" })}
              className="sr-only"
            />
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${type.color}`}>
              {type.balance} days left
            </span>
            <span className="text-[13px] font-semibold text-[#1E2A3A] text-center leading-tight">
              {type.label}
            </span>
            {leaveType === type.value && (
              <span className="absolute top-2 right-2 w-4 h-4 bg-amber-400 rounded-full flex items-center justify-center">
                <svg viewBox="0 0 10 10" fill="none" className="w-2.5 h-2.5">
                  <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            )}
          </label>
        ))}
      </div>
      {errors.leave_type && (
        <p className="text-[11px] text-red-500 flex items-center gap-1">
          <span>⚠</span> {errors.leave_type.message}
        </p>
      )}
    </div>
  );
}