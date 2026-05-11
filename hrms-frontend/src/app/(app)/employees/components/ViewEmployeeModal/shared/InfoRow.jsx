export default function InfoRow({ label, value, highlight }) {
  return (
    <div className="flex flex-col gap-0.5">
      <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">{label}</p>
      <p className={`text-[13px] ${highlight ? "font-semibold text-[#1E2A3A]" : "text-slate-600"}`}>
        {value || <span className="text-slate-300 italic">Not provided</span>}
      </p>
    </div>
  );
}