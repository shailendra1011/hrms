"use client";
import { useFormContext } from "react-hook-form";
import Field from "../shared/Field";
import SectionTitle from "../shared/SectionTitle";
import { inputCls } from "../shared/styles";

function AddressBlock({ prefix, title, subtitle, icon }) {
  const { register, formState: { errors } } = useFormContext();
  return (
    <div>
      <SectionTitle icon={icon} title={title} subtitle={subtitle} />
      <div className="space-y-4">
        <Field label="Address">
          <input {...register(`${prefix}_address`)} className={inputCls(false)} placeholder="Street, Building, Floor" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="City">
            <input {...register(`${prefix}_city`)} className={inputCls(false)} placeholder="Mumbai" />
          </Field>
          <Field label="State">
            <input {...register(`${prefix}_state`)} className={inputCls(false)} placeholder="Maharashtra" />
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Pincode" error={errors[`${prefix}_pincode`]?.message}>
            <input
              {...register(`${prefix}_pincode`, {
                pattern: { value: /^\d{6}$/, message: "6-digit pincode" },
              })}
              className={inputCls(errors[`${prefix}_pincode`])}
              placeholder="400001"
            />
          </Field>
          <Field label="Country">
            <input {...register(`${prefix}_country`)} className={inputCls(false)} placeholder="India" />
          </Field>
        </div>
      </div>
    </div>
  );
}

export default function StepAddress() {
  return (
    <div className="space-y-6">
      <AddressBlock prefix="ca" icon="📍" title="Current Address" subtitle="Where the employee currently lives" />
      <AddressBlock prefix="pa" icon="🏠" title="Permanent Address" subtitle="Permanent / home address" />
    </div>
  );
}