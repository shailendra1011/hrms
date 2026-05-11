import InfoRow from "../shared/InfoRow";

const statusStyles = {
  Active:    "bg-green-50 text-green-700 border border-green-200",
  "On Leave": "bg-amber-50 text-amber-700 border border-amber-200",
  Inactive:  "bg-red-50 text-red-600 border border-red-200",
};

export default function SectionBasic({ emp }) {
  return (
    <div className="space-y-5">
      {/* Avatar + name hero */}
      <div className="flex items-center gap-4 p-4 rounded-xl bg-[#FAFAF7] border border-gray-100">
        <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xl font-bold shrink-0">
          {emp.first_name?.[0]?.toUpperCase()}{emp.last_name?.[0]?.toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[15px] font-semibold text-[#1E2A3A]">
            {emp.first_name} {emp.last_name}
          </p>
          <p className="text-[12px] text-slate-400">{emp.designation} · {emp.department}</p>
          <div className="mt-1.5">
            <span className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${statusStyles[emp.status] || statusStyles.Active}`}>
              {emp.status}
            </span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="text-[11px] text-slate-400 uppercase tracking-wide">Emp Code</p>
          <p className="text-[13px] font-mono font-semibold text-amber-600">{emp.employee_code}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        <InfoRow label="Email"          value={emp.email} />
        <InfoRow label="Phone"          value={emp.phone} />
        <InfoRow label="Alternate Phone" value={emp.alternate_phone} />
        <InfoRow label="Date of Birth"  value={emp.dob ? new Date(emp.dob).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : null} />
        <InfoRow label="Gender"         value={emp.gender} />
        <InfoRow label="Marital Status" value={emp.marital_status} />
        <InfoRow label="Blood Group"    value={emp.blood_group} highlight />
      </div>
    </div>
  );
}