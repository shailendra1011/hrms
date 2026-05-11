"use client";

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import LeaveTypeSelector from "./components/LeaveTypeSelector";
import LeaveDuration     from "./components/LeaveDuration";
import LeaveReason       from "./components/LeaveReason";
import EmergencyContact  from "./components/EmergencyContact";
import LeaveBalance      from "./components/LeaveBalance";
import LeavePolicy       from "./components/LeavePolicy";

function getDayCount(from, to, isHalfDay) {
  if (!from || !to) return 0;
  const start = new Date(from);
  const end   = new Date(to);
  if (end < start) return 0;
  const diff = Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
  return isHalfDay ? 0.5 : diff;
}

export default function LeaveManagementPage() {
  const [submitted, setSubmitted] = useState(false);

  const methods = useForm({
    defaultValues: {
      leave_type: "",
      from_date:  "",
      to_date:    "",
      half_day:   false,
      reason:     "",
      ec_name:    "",
      ec_phone:   "",
    },
    mode: "onTouched",
  });

  const { handleSubmit, reset, watch, formState: { isSubmitting } } = methods;
  const [fromDate, toDate, isHalfDay] = watch(["from_date", "to_date", "half_day"]);
  const dayCount = getDayCount(fromDate, toDate, isHalfDay);

  const onSubmit = async (data) => {
    const payload = {
      leave_type:  data.leave_type,
      from_date:   data.from_date,
      to_date:     data.to_date,
      is_half_day: data.half_day,
      days_count:  dayCount,
      reason:      data.reason,
      emergency_contact: {
        name:  data.ec_name  || undefined,
        phone: data.ec_phone || undefined,
      },
    };
    try {
      const res = await fetch("http://localhost:7002/admin/apply/leave", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      console.log("Leave submitted:", result);
      setSubmitted(true);
      reset();
    } catch (err) {
      console.error("Submit failed:", err);
    }
  };

  return (
    <FormProvider {...methods}>
      <div className="space-y-5">

        {/* Header */}
        <div>
          <h2 className="text-[18px] font-semibold text-[#1E2A3A]">Leave Management</h2>
          <p className="text-[13px] text-slate-400 mt-0.5">Submit and track your leave requests</p>
        </div>

        {/* Success Banner */}
        {submitted && (
          <div className="flex items-center justify-between p-4 rounded-xl bg-green-50 border border-green-200">
            <div className="flex items-center gap-2.5">
              <span className="text-green-500 text-lg">✓</span>
              <p className="text-[13px] font-medium text-green-700">
                Leave request submitted successfully!
              </p>
            </div>
            <button
              onClick={() => setSubmitted(false)}
              className="text-[12px] text-green-600 hover:text-green-800 font-medium"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Two-column layout */}
        <div className="grid gap-5" style={{ gridTemplateColumns: "1fr 300px" }}>

          {/* LEFT — Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <LeaveTypeSelector />
            <LeaveDuration />
            <LeaveReason />
            <EmergencyContact />

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pb-6">
              <button
                type="button"
                onClick={() => reset()}
                className="h-9 px-4 rounded-lg border border-gray-200 text-[13px] text-slate-600 hover:bg-gray-100 transition-colors"
              >
                Reset
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 h-9 px-6 rounded-lg bg-amber-400 hover:bg-amber-500
                           text-[13px] font-semibold transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                    Submitting...
                  </>
                ) : (
                  "Submit Request"
                )}
              </button>
            </div>
          </form>

          {/* RIGHT — Sidebar */}
          <div className="space-y-4">
            <LeaveBalance />
            <LeavePolicy />
          </div>
        </div>
      </div>
    </FormProvider>
  );
}