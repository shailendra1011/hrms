"use client";

import { useFormContext } from "react-hook-form";
import Field from "./shared/Field";
import { textareaCls } from "./shared/styles";

export default function LeaveReason() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <Field
        label="Reason for Leave"
        required
        error={errors.reason?.message}
        hint="Briefly describe the reason for your leave request"
      >
        <textarea
          {...register("reason", {
            required: "Reason is required",
            minLength: { value: 10, message: "At least 10 characters" },
          })}
          className={textareaCls(errors.reason)}
          rows={4}
          placeholder="e.g. Family function, medical appointment, personal work..."
        />
      </Field>
    </div>
  );
}