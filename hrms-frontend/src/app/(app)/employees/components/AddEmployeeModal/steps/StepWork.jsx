"use client";
import { useFormContext } from "react-hook-form";
import Field from "../shared/Field";
import SectionTitle from "../shared/SectionTitle";
import { inputCls, selectCls } from "../shared/styles";

export default function StepWork() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-4">
      <SectionTitle icon="💼" title="Work Details" subtitle="Employment and role information" />

      <div className="grid grid-cols-2 gap-4">
        <Field label="Designation" required error={errors.designation?.message}>
          <input
            {...register("designation", { required: "Designation is required" })}
            className={inputCls(errors.designation)}
            placeholder="Software Engineer"
          />
        </Field>
        <Field label="Department" required error={errors.department?.message}>
          <input
            {...register("department", { required: "Department is required" })}
            className={inputCls(errors.department)}
            placeholder="Engineering"
          />
        </Field>
      </div>

      <Field label="Role / Permissions">
        <input {...register("role")} className={inputCls(false)} placeholder="admin / hr / employee" />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Joining Date" required error={errors.joining_date?.message}>
          <input
            type="date"
            {...register("joining_date", { required: "Joining date is required" })}
            className={inputCls(errors.joining_date)}
          />
        </Field>
        <Field label="Relieving Date">
          <input type="date" {...register("relieving_date")} className={inputCls(false)} />
        </Field>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Field label="Employment Type" required error={errors.employment_type?.message}>
          <select
            {...register("employment_type", { required: "Required" })}
            className={selectCls(errors.employment_type)}
          >
            <option value="">Select</option>
            <option>Full-Time</option>
            <option>Part-Time</option>
            <option>Intern</option>
            <option>Contract</option>
          </select>
        </Field>
        <Field label="Work Mode">
          <select {...register("work_mode")} className={selectCls(false)}>
            <option value="">Select</option>
            <option>WFO</option>
            <option>WFH</option>
            <option>Hybrid</option>
          </select>
        </Field>
        <Field label="Status">
          <select {...register("status")} className={selectCls(false)}>
            <option>Active</option>
            <option>Inactive</option>
            <option>On Leave</option>
          </select>
        </Field>
      </div>
    </div>
  );
}