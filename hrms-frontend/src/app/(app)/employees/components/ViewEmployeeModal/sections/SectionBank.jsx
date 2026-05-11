import InfoRow from "../shared/InfoRow";

export default function SectionBank({ emp }) {
  const b = emp.bank_details;
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-[#FAFAF7] border border-gray-100">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-base">🏦</span>
          <p className="text-[12px] font-semibold text-slate-500 uppercase tracking-wide">Bank Details</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
          <InfoRow label="Account Holder" value={b?.account_holder_name} highlight />
          <InfoRow label="Bank Name"      value={b?.bank_name} />
          <InfoRow label="Account Number" value={b?.account_number ? `••••${b.account_number.slice(-4)}` : null} highlight />
          <InfoRow label="IFSC Code"      value={b?.ifsc_code} />
          <InfoRow label="Branch"         value={b?.branch_name} />
          <InfoRow label="UPI ID"         value={b?.upi_id} />
        </div>
      </div>
    </div>
  );
}