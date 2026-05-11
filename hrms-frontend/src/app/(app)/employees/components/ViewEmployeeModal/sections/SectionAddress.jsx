import InfoRow from "../shared/InfoRow";

function AddressBlock({ title, icon, address }) {
  if (!address) return null;
  const full = [address.address, address.city, address.state, address.pincode, address.country]
    .filter(Boolean).join(", ");
  return (
    <div className="p-4 rounded-xl bg-[#FAFAF7] border border-gray-100">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-base">{icon}</span>
        <p className="text-[12px] font-semibold text-slate-500 uppercase tracking-wide">{title}</p>
      </div>
      <p className="text-[13px] text-slate-600 leading-relaxed">
        {full || <span className="text-slate-300 italic">Not provided</span>}
      </p>
    </div>
  );
}

export default function SectionAddress({ emp }) {
  return (
    <div className="space-y-4">
      <AddressBlock title="Current Address"   icon="📍" address={emp.current_address} />
      <AddressBlock title="Permanent Address" icon="🏠" address={emp.permanent_address} />
    </div>
  );
}