"use client";

import { useFormContext } from "react-hook-form";
import Field from "./shared/Field";
import { inputCls } from "./shared/styles";
import { LEAVE_TYPES } from "./shared/styles";

function getDayCount(from, to, isHalfDay) {
  if (!from || !to) return 0;
  const start = new Date(from);
  const end   = new Date(to);
  if (end < start) return 0;
  const diff = Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
  return isHalfDay ? 0.5 : diff;
}

export default function LeaveDuration() {
  const { register, watch, setValue, formState: { errors } } = useFormContext();
  const [fromDate, toDate, isHalfDay, leaveType] = watch([
    "from_date", "to_date", "half_day", "leave_type",
  ]);

  const isSingleDay = fromDate && toDate && fromDate === toDate;
  const dayCount    = getDayCount(fromDate, toDate, isHalfDay);
  const leaveInfo   = LEAVE_TYPES.find((l) => l.value === leaveType);
  const isExceeding = leaveInfo && dayCount > leaveInfo.balance;

  // reset half day if user picks a range
  const handleToDate = (e) => {
    if (fromDate && e.target.value !== fromDate) {
      setValue("half_day", false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-4">
      <p className="text-[13px] font-semibold text-[#1E2A3A]">Leave Duration</p>

      {/* Date Range */}
      <div className="grid grid-cols-2 gap-4">
        <Field label="From Date" required error={errors.from_date?.message}>
          <input
            type="date"
            {...register("from_date", { required: "Start date is required" })}
            className={inputCls(errors.from_date)}
            min={new Date().toISOString().split("T")[0]}
          />
        </Field>
        <Field label="To Date" required error={errors.to_date?.message}>
          <input
            type="date"
            {...register("to_date", {
              required: "End date is required",
              validate: (val) =>
                !fromDate ||
                new Date(val) >= new Date(fromDate) ||
                "Must be after start date",
              onChange: handleToDate,
            })}
            className={inputCls(errors.to_date)}
            min={fromDate || new Date().toISOString().split("T")[0]}
          />
        </Field>
      </div>

      {/* Summary Row */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAFAF7] border border-gray-100">

        {/* Half Day Toggle — only shown for single day */}
        <div className={`transition-opacity ${isSingleDay ? "opacity-100" : "opacity-40 pointer-events-none"}`}>
          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <div className="relative">
              <input
                type="checkbox"
                {...register("half_day")}
                disabled={!isSingleDay}
                className="sr-only peer"
              />
              <div className="w-9 h-5 rounded-full bg-gray-200 peer-checked:bg-amber-400 transition-colors" />
              <div className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform peer-checked:translate-x-4" />
            </div>
            <div>
              <p className="text-[13px] text-[#1E2A3A] font-medium leading-tight">Half Day</p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {isSingleDay ? "Available for single day" : "Select same date for both"}
              </p>
            </div>
          </label>
        </div>

        {/* Day Count Badge */}
        {dayCount > 0 ? (
          <div className={`flex flex-col items-end gap-0.5`}>
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold
              ${isExceeding
                ? "bg-red-50 text-red-600 border border-red-200"
                : "bg-amber-50 text-amber-700 border border-amber-200"}`}
            >
              {dayCount === 0.5 ? "½ day" : `${dayCount} ${dayCount === 1 ? "day" : "days"}`}
            </div>
            {isExceeding && (
              <p className="text-[11px] text-red-500 font-medium">Exceeds balance</p>
            )}
          </div>
        ) : (
          <p className="text-[12px] text-slate-300">No dates selected</p>
        )}
      </div>

      {/* Exceed Warning */}
      {isExceeding && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200">
          <span className="text-red-500 shrink-0 text-sm">⚠</span>
          <p className="text-[12px] text-red-600 leading-relaxed">
            You are requesting <strong>{dayCount} days</strong> but only have{" "}
            <strong>{leaveInfo?.balance} days</strong> of {leaveInfo?.label} remaining.
            Your request may be rejected.
          </p>
        </div>
      )}
    </div>
  );
}