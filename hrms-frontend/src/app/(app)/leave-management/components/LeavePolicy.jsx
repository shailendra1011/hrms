const POLICIES = [
  "Apply at least 2 days in advance",
  "Sick leave requires a medical certificate",
  "Earned leave can be carried forward",
  "Max 3 consecutive casual leaves",
];

export default function LeavePolicy() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
      <p className="text-[12px] font-semibold text-amber-700">📋 Leave Policy</p>
      <ul className="space-y-1.5">
        {POLICIES.map((note) => (
          <li key={note} className="text-[11px] text-amber-600 flex items-start gap-1.5">
            <span className="mt-0.5 shrink-0">·</span>
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}