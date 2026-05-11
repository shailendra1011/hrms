"use client";

export default function SectionSalary({ emp }) {
  const s = emp?.salary_details;

  if (!s || Object.keys(s).length === 0) {
    return (
      <div className="p-6 rounded-xl bg-[#FAFAF7] border border-gray-100 text-center">
        <p className="text-[13px] text-slate-400 italic">No salary details provided</p>
      </div>
    );
  }

  const items = [
    { label: "Basic Salary", val: s.basic_salary, color: "text-blue-600",   bg: "bg-blue-50   border-blue-100"   },
    { label: "HRA",          val: s.hra,           color: "text-violet-600", bg: "bg-violet-50 border-violet-100" },
    { label: "Allowances",   val: s.allowances,    color: "text-green-600",  bg: "bg-green-50  border-green-100"  },
    { label: "Deductions",   val: s.deductions,    color: "text-red-500",    bg: "bg-red-50    border-red-100"    },
  ];

  const computed =
    (Number(s.basic_salary) || 0) +
    (Number(s.hra) || 0) +
    (Number(s.allowances) || 0) -
    (Number(s.deductions) || 0);

  const net = s.net_salary || computed;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {items.map(({ label, val, color, bg }) => (
          <div key={label} className={`p-4 rounded-xl border ${bg}`}>
            <p className="text-[11px] text-slate-400 uppercase tracking-wide mb-1">{label}</p>
            <p className={`text-[18px] font-bold ${color}`}>
              ₹{Number(val || 0).toLocaleString("en-IN")}
            </p>
          </div>
        ))}
      </div>

      {/* Net Salary */}
      <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold text-amber-600 uppercase tracking-wide">
            Net Salary
          </p>
          <p className="text-[11px] text-amber-400 mt-0.5">After all deductions</p>
        </div>
        <p className="text-[22px] font-bold text-[#1E2A3A]">
          ₹{Number(net).toLocaleString("en-IN")}
        </p>
      </div>
    </div>
  );
}