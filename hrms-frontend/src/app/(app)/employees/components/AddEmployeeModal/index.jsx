"use client";

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon, CheckIcon } from "@heroicons/react/24/outline";

import { STEPS, STEP_FIELDS } from "./constants";
import StepBasic from "./steps/StepBasic";
import StepWork from "./steps/StepWork";
import StepAddress from "./steps/StepAddress";
import StepEmergency from "./steps/StepEmergency";
import StepBank from "./steps/StepBank";
import StepSalary from "./steps/StepSalary";
import axios from "axios";

const STEP_COMPONENTS = [StepBasic, StepWork, StepAddress, StepEmergency, StepBank, StepSalary];

export default function AddEmployeeModal({ onClose, onAdd }) {
  const [step, setStep] = useState(0);
  const methods = useForm({ defaultValues: { status: "Active" }, mode: "onTouched" });
  const { handleSubmit, trigger } = methods;
  const isLast = step === STEPS.length - 1;
  const StepContent = STEP_COMPONENTS[step];

  const handleNext = async () => {
    const fields = STEP_FIELDS[step];
    const valid = fields.length === 0 || await trigger(fields);
    if (valid) setStep((s) => s + 1);
  };

  const onSubmit = async (data) => {
    const payload = {
      employee_code: data.employee_code,
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email,
      phone: data.phone,
      alternate_phone: data.alternate_phone || undefined,
      profile_image: data.profile_image || undefined,
      gender: data.gender || undefined,
      marital_status: data.marital_status || undefined,
      dob: data.dob || undefined,
      blood_group: data.blood_group || undefined,
      joining_date: data.joining_date,
      relieving_date: data.relieving_date || null,
      employment_type: data.employment_type,
      work_mode: data.work_mode || undefined,
      designation: data.designation,
      department: data.department,
      role: data.role || undefined,
      status: data.status || "Active",

      current_address: {
        address: data.ca_address || undefined,
        city: data.ca_city || undefined,
        state: data.ca_state || undefined,
        pincode: data.ca_pincode || undefined,
        country: data.ca_country || undefined,
      },

      permanent_address: {
        address: data.pa_address || undefined,
        city: data.pa_city || undefined,
        state: data.pa_state || undefined,
        pincode: data.pa_pincode || undefined,
        country: data.pa_country || undefined,
      },

      emergency_contact: {
        name: data.ec_name || undefined,
        relation: data.ec_relation || undefined,
        phone: data.ec_phone || undefined,
      },

      bank_details: {
        account_holder_name: data.account_holder_name || undefined,
        account_number: data.account_number || undefined,
        ifsc_code: data.ifsc_code || undefined,
        bank_name: data.bank_name || undefined,
        branch_name: data.branch_name || undefined,
        upi_id: data.upi_id || undefined,
      },

      salary_details: {
        basic_salary: data.basic_salary ? Number(data.basic_salary) : undefined,
        hra: data.hra ? Number(data.hra) : undefined,
        allowances: data.allowances ? Number(data.allowances) : undefined,
        deductions: data.deductions ? Number(data.deductions) : undefined,
        net_salary: data.net_salary ? Number(data.net_salary) : undefined,
      },
    };

    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/add-Edit/employee`,payload);
      onAdd(res.data);
      onClose();

    } catch (err) {
      console.error("Network error:", err);
      // show toast/alert here
    }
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
          <div className="flex items-center px-6 py-3 border-b border-gray-100 bg-[#FAFAF7] shrink-0 overflow-x-auto">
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
                  {i < step ? <CheckIcon className="h-3 w-3" /> : <span>{s.icon}</span>}
                  <span className={i > step && i !== step ? "hidden sm:inline" : ""}>{s.label}</span>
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

            <div className="flex items-center gap-1.5">
              {STEPS.map((_, i) => (
                <div
                  key={i}
                  className={`rounded-full transition-all ${i === step ? "w-4 h-1.5 bg-amber-400"
                    : i < step ? "w-1.5 h-1.5 bg-green-400"
                      : "w-1.5 h-1.5 bg-gray-200"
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