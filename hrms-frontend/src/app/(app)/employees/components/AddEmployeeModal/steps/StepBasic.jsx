"use client";
import { useFormContext } from "react-hook-form";
import Field from "../shared/Field";
import SectionTitle from "../shared/SectionTitle";
import { inputCls, selectCls } from "../shared/styles";

export default function StepBasic() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-4">
      <SectionTitle icon="👤" title="Basic Information" subtitle="Personal details of the employee" />

      <div className="grid grid-cols-2 gap-4">
        <Field label="First Name" required error={errors.first_name?.message}>
          <input
            {...register("first_name", { required: "First name is required" })}
            className={inputCls(errors.first_name)}
            placeholder="John"
          />
        </Field>
        <Field label="Last Name" required error={errors.last_name?.message}>
          <input
            {...register("last_name", { required: "Last name is required" })}
            className={inputCls(errors.last_name)}
            placeholder="Doe"
          />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Employee Code" required error={errors.employee_code?.message}>
          <input
            {...register("employee_code", {
              required: "Employee code is required",
              pattern: { value: /^[A-Za-z0-9-]+$/, message: "Alphanumeric only" },
            })}
            className={inputCls(errors.employee_code)}
            placeholder="EMP-001"
          />
        </Field>
        <Field label="Date of Birth" error={errors.dob?.message}>
          <input type="date" {...register("dob")} className={inputCls(errors.dob)} />
        </Field>
      </div>

      <Field label="Email Address" required error={errors.email?.message}>
        <input
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
          })}
          className={inputCls(errors.email)}
          placeholder="john.doe@company.com"
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Phone" required error={errors.phone?.message}>
          <input
            {...register("phone", {
              required: "Phone is required",
              pattern: { value: /^[+\d\s-]{7,15}$/, message: "Enter a valid phone" },
            })}
            className={inputCls(errors.phone)}
            placeholder="+91 9000000000"
          />
        </Field>
        <Field label="Alternate Phone">
          <input {...register("alternate_phone")} className={inputCls(false)} placeholder="+91 8000000000" />
        </Field>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Field label="Gender">
          <select {...register("gender")} className={selectCls(false)}>
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </Field>
        <Field label="Marital Status">
          <select {...register("marital_status")} className={selectCls(false)}>
            <option value="">Select</option>
            <option>Single</option>
            <option>Married</option>
          </select>
        </Field>
        <Field label="Blood Group">
          <select {...register("blood_group")} className={selectCls(false)}>
            <option value="">Select</option>
            {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(g => <option key={g}>{g}</option>)}
          </select>
        </Field>
      </div>
    </div>
  );
}