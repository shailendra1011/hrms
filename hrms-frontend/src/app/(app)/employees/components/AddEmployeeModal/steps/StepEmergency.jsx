"use client";
import { useFormContext } from "react-hook-form";
import Field from "../shared/Field";
import SectionTitle from "../shared/SectionTitle";
import { inputCls } from "../shared/styles";

export default function StepEmergency() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-4">
      <SectionTitle icon="🚨" title="Emergency Contact" subtitle="Person to reach in case of emergency" />
      <Field label="Contact Name">
        <input {...register("ec_name")} className={inputCls(false)} placeholder="Jane Doe" />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Relation">
          <input {...register("ec_relation")} className={inputCls(false)} placeholder="Spouse, Parent, Sibling…" />
        </Field>
        <Field label="Phone" error={errors.ec_phone?.message}>
          <input
            {...register("ec_phone", {
              pattern: { value: /^[+\d\s-]{7,15}$/, message: "Invalid phone" },
            })}
            className={inputCls(errors.ec_phone)}
            placeholder="+91 9000000000"
          />
        </Field>
      </div>
    </div>
  );
}