export default function Field({
  label,
  children,
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5">
        {label}
      </label>

      {children}
    </div>
  );
}