"use client";
import { useFormContext } from "react-hook-form";
import Field from "../shared/Field";
import SectionTitle from "../shared/SectionTitle";
import { inputCls } from "../shared/styles";

export default function StepSalary() {
  const { register, watch, formState: { errors } } = useFormContext();
  const [basic, hra, allowances, deductions] = watch(["basic_salary", "hra", "allowances", "deductions"]);

  const net =
    (Number(basic) || 0) +
    (Number(hra) || 0) +
    (Number(allowances) || 0) -
    (Number(deductions) || 0);

  const showPreview = basic || hra || allowances || deductions;

  return (
    <div className="space-y-4">
      <SectionTitle icon="💰" title="Salary Details" subtitle="Compensation breakdown" />
      <div className="grid grid-cols-2 gap-4">
        <Field label="Basic Salary (₹)" error={errors.basic_salary?.message}>
          <input
            type="number"
            {...register("basic_salary", { min: { value: 0, message: "Must be positive" } })}
            className={inputCls(errors.basic_salary)}
            placeholder="30000"
          />
        </Field>
        <Field label="HRA (₹)">
          <input type="number" {...register("hra")} className={inputCls(false)} placeholder="12000" />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Allowances (₹)">
          <input type="number" {...register("allowances")} className={inputCls(false)} placeholder="5000" />
        </Field>
        <Field label="Deductions (₹)">
          <input type="number" {...register("deductions")} className={inputCls(false)} placeholder="2000" />
        </Field>
      </div>
      <Field label="Net Salary (₹)" hint="Override auto-calculated value if needed">
        <input
          type="number"
          {...register("net_salary")}
          className={inputCls(false)}
          placeholder={showPreview ? String(net) : "45000"}
        />
      </Field>

      {showPreview && (
        <div className="mt-2 p-4 rounded-xl bg-amber-50 border border-amber-100">
          <p className="text-[11px] font-semibold text-amber-700 uppercase tracking-wide mb-3">Salary Preview</p>
          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { label: "Basic",      val: basic },
              { label: "HRA",        val: hra },
              { label: "Allowances", val: allowances },
              { label: "Deductions", val: deductions },
            ].map(({ label, val }) => (
              <div key={label} className="bg-white rounded-lg p-2 border border-amber-100">
                <p className="text-[10px] text-amber-500">{label}</p>
                <p className="text-[13px] font-semibold text-[#1E2A3A]">
                  ₹{Number(val || 0).toLocaleString("en-IN")}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between px-1 pt-2 border-t border-amber-100">
            <p className="text-[12px] text-amber-600 font-medium">Net Salary</p>
            <p className="text-[14px] font-bold text-[#1E2A3A]">₹{net.toLocaleString("en-IN")}</p>
          </div>
        </div>
      )}
    </div>
  );
}