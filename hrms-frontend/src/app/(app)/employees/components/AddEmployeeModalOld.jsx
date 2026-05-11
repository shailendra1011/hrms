"use client";

import { useState } from "react";
import { useForm, FormProvider, useFormContext } from "react-hook-form";
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon, CheckIcon } from "@heroicons/react/24/outline";

// ─── Shared Styles ───────────────────────────────────────────────────────────

const inputCls = (error) =>
  `w-full h-9 rounded-lg border px-3 text-[13px] text-[#1E2A3A] bg-[#FAFAF7]
   focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent transition-all
   ${error ? "border-red-300 bg-red-50" : "border-gray-200"}`;

const selectCls = (error) =>
  `w-full h-9 rounded-lg border px-3 text-[13px] text-[#1E2A3A] bg-[#FAFAF7]
   focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent transition-all
   ${error ? "border-red-300 bg-red-50" : "border-gray-200"}`;

// ─── Reusable Field ───────────────────────────────────────────────────────────

function Field({ label, required, hint, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-[11px] text-red-500 flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      )}
      {!error && hint && <p className="text-[11px] text-slate-400">{hint}</p>}
    </div>
  );
}

// ─── Section Title ────────────────────────────────────────────────────────────

function SectionTitle({ icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100">
      <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-base">
        {icon}
      </div>
      <div>
        <p className="text-[13px] font-semibold text-[#1E2A3A]">{title}</p>
        <p className="text-[11px] text-slate-400">{subtitle}</p>
      </div>
    </div>
  );
}

// ─── Steps Config ─────────────────────────────────────────────────────────────

const STEPS = [
  { key: "basic",     label: "Basic Info",   icon: "👤" },
  { key: "work",      label: "Work Details", icon: "💼" },
  { key: "address",   label: "Address",      icon: "🏠" },
  { key: "emergency", label: "Emergency",    icon: "🚨" },
  { key: "bank",      label: "Bank",         icon: "🏦" },
  { key: "salary",    label: "Salary",       icon: "💰" },
];

// Fields that must be validated per step before proceeding
const STEP_FIELDS = [
  ["employee_code", "first_name", "last_name", "email", "phone"],
  ["designation", "department", "joining_date", "employment_type"],
  [],
  [],
  [],
  [],
];

// ─── Step Components ──────────────────────────────────────────────────────────

function StepBasic() {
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
          <input
            type="date"
            {...register("dob")}
            className={inputCls(errors.dob)}
          />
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
        <Field label="Alternate Phone" error={errors.alternate_phone?.message}>
          <input
            {...register("alternate_phone")}
            className={inputCls(errors.alternate_phone)}
            placeholder="+91 8000000000"
          />
        </Field>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Field label="Gender" error={errors.gender?.message}>
          <select {...register("gender")} className={selectCls(errors.gender)}>
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </Field>
        <Field label="Marital Status" error={errors.marital_status?.message}>
          <select {...register("marital_status")} className={selectCls(errors.marital_status)}>
            <option value="">Select</option>
            <option>Single</option>
            <option>Married</option>
          </select>
        </Field>
        <Field label="Blood Group" error={errors.blood_group?.message}>
          <select {...register("blood_group")} className={selectCls(errors.blood_group)}>
            <option value="">Select</option>
            {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(g => <option key={g}>{g}</option>)}
          </select>
        </Field>
      </div>
    </div>
  );
}

function StepWork() {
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

      <Field label="Role / Permissions" error={errors.role?.message}>
        <input
          {...register("role")}
          className={inputCls(errors.role)}
          placeholder="admin / hr / employee"
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Joining Date" required error={errors.joining_date?.message}>
          <input
            type="date"
            {...register("joining_date", { required: "Joining date is required" })}
            className={inputCls(errors.joining_date)}
          />
        </Field>
        <Field label="Relieving Date" error={errors.relieving_date?.message}>
          <input
            type="date"
            {...register("relieving_date")}
            className={inputCls(errors.relieving_date)}
          />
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
        <Field label="Work Mode" error={errors.work_mode?.message}>
          <select {...register("work_mode")} className={selectCls(errors.work_mode)}>
            <option value="">Select</option>
            <option>WFO</option>
            <option>WFH</option>
            <option>Hybrid</option>
          </select>
        </Field>
        <Field label="Status" error={errors.status?.message}>
          <select {...register("status")} className={selectCls(errors.status)}>
            <option>Active</option>
            <option>Inactive</option>
            <option>On Leave</option>
          </select>
        </Field>
      </div>
    </div>
  );
}

function StepAddress() {
  const { register, formState: { errors } } = useFormContext();
  const addrFields = (prefix) => (
    <div className="space-y-4">
      <Field label="Address" error={errors[`${prefix}_address`]?.message}>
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
        <Field label="Pincode">
          <input {...register(`${prefix}_pincode`, {
            pattern: { value: /^\d{6}$/, message: "6-digit pincode" }
          })} className={inputCls(errors[`${prefix}_pincode`])} placeholder="400001" />
        </Field>
        <Field label="Country">
          <input {...register(`${prefix}_country`)} className={inputCls(false)} placeholder="India" />
        </Field>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <SectionTitle icon="📍" title="Current Address" subtitle="Where the employee currently lives" />
        {addrFields("ca")}
      </div>
      <div>
        <SectionTitle icon="🏠" title="Permanent Address" subtitle="Permanent / home address" />
        {addrFields("pa")}
      </div>
    </div>
  );
}

function StepEmergency() {
  const { register, formState: { errors } } = useFormContext();
  return (
    <div className="space-y-4">
      <SectionTitle icon="🚨" title="Emergency Contact" subtitle="Person to reach in case of emergency" />
      <Field label="Contact Name" error={errors.ec_name?.message}>
        <input {...register("ec_name")} className={inputCls(false)} placeholder="Jane Doe" />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Relation">
          <input {...register("ec_relation")} className={inputCls(false)} placeholder="Spouse, Parent, Sibling…" />
        </Field>
        <Field label="Phone" error={errors.ec_phone?.message}>
          <input
            {...register("ec_phone", {
              pattern: { value: /^[+\d\s-]{7,15}$/, message: "Invalid phone" }
            })}
            className={inputCls(errors.ec_phone)}
            placeholder="+91 9000000000"
          />
        </Field>
      </div>
    </div>
  );
}

function StepBank() {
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
              pattern: { value: /^\d{9,18}$/, message: "Enter valid account number" }
            })}
            className={inputCls(errors.account_number)}
            placeholder="XXXXXXXXXXXX"
          />
        </Field>
        <Field label="IFSC Code" error={errors.ifsc_code?.message}>
          <input
            {...register("ifsc_code", {
              pattern: { value: /^[A-Z]{4}0[A-Z0-9]{6}$/, message: "Invalid IFSC (e.g. HDFC0001234)" }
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

function StepSalary() {
  const { register, watch, formState: { errors } } = useFormContext();
  const [basic, hra, allowances, deductions] = watch([
    "basic_salary", "hra", "allowances", "deductions"
  ]);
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
            <p className="text-[14px] font-bold text-[#1E2A3A]">
              ₹{net.toLocaleString("en-IN")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Step Content Map ─────────────────────────────────────────────────────────

const STEP_COMPONENTS = [
  StepBasic,
  StepWork,
  StepAddress,
  StepEmergency,
  StepBank,
  StepSalary,
];

// ─── Main Modal ───────────────────────────────────────────────────────────────

export default function AddEmployeeModal({ onClose, onAdd }) {
  const [step, setStep] = useState(0);

  const methods = useForm({
    defaultValues: {
      status: "Active",
    },
    mode: "onTouched",
  });

  const { handleSubmit, trigger } = methods;
  const isLast = step === STEPS.length - 1;
  const StepContent = STEP_COMPONENTS[step];

  const handleNext = async () => {
    const fields = STEP_FIELDS[step];
    const valid = fields.length === 0 || await trigger(fields);
    if (valid) setStep((s) => s + 1);
  };

  const onSubmit = (data) => {
    onAdd({
      id: Date.now(),
      name: `${data.first_name} ${data.last_name}`,
      role: data.designation,
      department: data.department,
      email: data.email,
      phone: data.phone,
      status: data.status || "Active",
      joined: data.joining_date || "Today",
      avatar: data.first_name?.[0]?.toUpperCase() || "?",
      avatarBg: "bg-amber-100 text-amber-700",
      rawData: data,
    });
    onClose();
  };

  return (
    <FormProvider {...methods}>
      <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-0 sm:p-4">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white rounded-t-2xl sm:rounded-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* HEADER */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
            <div>
              <h3 className="font-semibold text-[15px] text-[#1E2A3A]">Add Employee</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Step {step + 1} of {STEPS.length} — {STEPS[step].label}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
            >
              <XMarkIcon className="h-4 w-4 text-slate-500" />
            </button>
          </div>

          {/* STEP PROGRESS */}
          <div className="flex items-center gap-0 px-6 py-3 border-b border-gray-100 bg-[#FAFAF7] shrink-0 overflow-x-auto">
            {STEPS.map((s, i) => (
              <div key={s.key} className="flex items-center">
                <button
                  type="button"
                  onClick={() => i < step && setStep(i)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all whitespace-nowrap
                    ${i === step ? "bg-amber-400 text-white"
                      : i < step ? "text-green-600 cursor-pointer hover:bg-green-50"
                      : "text-slate-400 cursor-default"}`}
                >
                  {i < step
                    ? <CheckIcon className="h-3 w-3" />
                    : <span>{s.icon}</span>}
                  <span className={i > step && i !== step ? "hidden sm:inline" : ""}>
                    {s.label}
                  </span>
                </button>
                {i < STEPS.length - 1 && (
                  <div className={`w-4 h-px mx-1 ${i < step ? "bg-green-300" : "bg-gray-200"}`} />
                )}
              </div>
            ))}
          </div>

          {/* BODY */}
          <div className="overflow-y-auto flex-1 p-6">
            <StepContent />
          </div>

          {/* FOOTER */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-[#FAFAF7] shrink-0">
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              disabled={step === 0}
              className="flex items-center gap-1.5 h-9 px-4 rounded-lg border border-gray-200 text-[13px] text-slate-600
                         hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeftIcon className="h-3.5 w-3.5" />
              Back
            </button>

            {/* Dot Progress */}
            <div className="flex items-center gap-1.5">
              {STEPS.map((_, i) => (
                <div
                  key={i}
                  className={`rounded-full transition-all ${
                    i === step ? "w-4 h-1.5 bg-amber-400"
                    : i < step  ? "w-1.5 h-1.5 bg-green-400"
                    :              "w-1.5 h-1.5 bg-gray-200"
                  }`}
                />
              ))}
            </div>

            {isLast ? (
              <button
                type="submit"
                className="flex items-center gap-1.5 h-9 px-5 rounded-lg bg-amber-400 hover:bg-amber-500 text-[13px] font-semibold transition-colors"
              >
                <CheckIcon className="h-3.5 w-3.5" />
                Save Employee
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-1.5 h-9 px-5 rounded-lg bg-amber-400 hover:bg-amber-500 text-[13px] font-semibold transition-colors"
              >
                Next
                <ChevronRightIcon className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </form>
      </div>
    </FormProvider>
  );
}