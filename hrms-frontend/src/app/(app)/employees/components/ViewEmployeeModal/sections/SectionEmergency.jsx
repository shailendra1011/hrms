"use client";

export default function SectionEmergency({ emp }) {
  const ec = emp?.emergency_contact;

  return (
    <div className="space-y-4">
      {!ec?.name && !ec?.phone ? (
        <div className="p-6 rounded-xl bg-[#FAFAF7] border border-gray-100 text-center">
          <p className="text-[13px] text-slate-400 italic">No emergency contact provided</p>
        </div>
      ) : (
        <div className="p-5 rounded-xl bg-red-50 border border-red-100">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-base">🚨</span>
            <p className="text-[12px] font-semibold text-red-500 uppercase tracking-wide">
              Emergency Contact
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            <div className="flex flex-col gap-0.5">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Name</p>
              <p className="text-[13px] font-semibold text-[#1E2A3A]">
                {ec?.name || <span className="text-slate-300 italic font-normal">Not provided</span>}
              </p>
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Relation</p>
              <p className="text-[13px] text-slate-600">
                {ec?.relation || <span className="text-slate-300 italic">Not provided</span>}
              </p>
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Phone</p>
              <p className="text-[13px] font-semibold text-[#1E2A3A]">
                {ec?.phone || <span className="text-slate-300 italic font-normal">Not provided</span>}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}