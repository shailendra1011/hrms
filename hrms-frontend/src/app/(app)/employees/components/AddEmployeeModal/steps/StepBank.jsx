"use client";
import { useFormContext } from "react-hook-form";
import Field from "../shared/Field";
import SectionTitle from "../shared/SectionTitle";
import { inputCls } from "../shared/styles";

export default function StepBank() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-4">
      <SectionTitle icon="🏦" title="Bank Details" subtitle="Salary disbursement information" />
      <Field label="Account Holder Name">
        <input {...register("account_holder_name")} className={inputCls(false)} placeholder="John Doe" />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Account Number" error={errors.account_number?.message}>
          <input
            {...register("account_number", {
              pattern: { value: /^\d{9,18}$/, message: "Enter valid account number" },
            })}
            className={inputCls(errors.account_number)}
            placeholder="XXXXXXXXXXXX"
          />
        </Field>
        <Field label="IFSC Code" error={errors.ifsc_code?.message}>
          <input
            {...register("ifsc_code", {
              pattern: { value: /^[A-Z]{4}0[A-Z0-9]{6}$/, message: "Invalid IFSC (e.g. HDFC0001234)" },
            })}
            className={inputCls(errors.ifsc_code)}
            placeholder="HDFC0001234"
          />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Bank Name">
          <input {...register("bank_name")} className={inputCls(false)} placeholder="HDFC Bank" />
        </Field>
        <Field label="Branch Name">
          <input {...register("branch_name")} className={inputCls(false)} placeholder="Andheri West" />
        </Field>
      </div>
      <Field label="UPI ID" hint="Optional — for quick reimbursements">
        <input {...register("upi_id")} className={inputCls(false)} placeholder="johndoe@upi" />
      </Field>
    </div>
  );
}