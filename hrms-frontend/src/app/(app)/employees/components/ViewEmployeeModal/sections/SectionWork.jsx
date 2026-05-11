import InfoRow from "../shared/InfoRow";

const typeBadge = {
  "Full-Time": "bg-blue-50 text-blue-700 border border-blue-200",
  "Part-Time": "bg-purple-50 text-purple-700 border border-purple-200",
  "Intern":    "bg-orange-50 text-orange-700 border border-orange-200",
  "Contract":  "bg-slate-100 text-slate-600 border border-slate-200",
};

const modeBadge = {
  "WFO":    "bg-green-50 text-green-700 border border-green-200",
  "WFH":    "bg-sky-50 text-sky-700 border border-sky-200",
  "Hybrid": "bg-violet-50 text-violet-700 border border-violet-200",
};

export default function SectionWork({ emp }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 flex-wrap">
        {emp.employment_type && (
          <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${typeBadge[emp.employment_type] || "bg-slate-100 text-slate-600"}`}>
            {emp.employment_type}
          </span>
        )}
        {emp.work_mode && (
          <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${modeBadge[emp.work_mode] || "bg-slate-100 text-slate-600"}`}>
            {emp.work_mode}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        <InfoRow label="Designation"     value={emp.designation} highlight />
        <InfoRow label="Department"      value={emp.department} highlight />
        <InfoRow label="Role"            value={emp.role} />
        <InfoRow label="Joining Date"    value={emp.joining_date ? new Date(emp.joining_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : null} />
        <InfoRow label="Relieving Date"  value={emp.relieving_date ? new Date(emp.relieving_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : null} />
      </div>

      {/* Leave Balance */}
      {emp.leave_balance && (
        <div className="mt-2 p-4 rounded-xl bg-[#FAFAF7] border border-gray-100">
          <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-3">Leave Balance</p>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Casual",  val: emp.leave_balance.casual_leave },
              { label: "Sick",    val: emp.leave_balance.sick_leave },
              { label: "Earned",  val: emp.leave_balance.earned_leave },
            ].map(({ label, val }) => (
              <div key={label} className="bg-white rounded-lg p-3 border border-gray-100">
                <p className="text-[20px] font-bold text-[#1E2A3A]">{val ?? 0}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}