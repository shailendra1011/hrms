export const inputCls = (error) =>
  `w-full h-9 rounded-lg border px-3 text-[13px] text-[#1E2A3A] bg-[#FAFAF7]
   focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent transition-all
   ${error ? "border-red-300 bg-red-50" : "border-gray-200"}`;

export const textareaCls = (error) =>
  `w-full rounded-lg border px-3 py-2 text-[13px] text-[#1E2A3A] bg-[#FAFAF7] resize-none
   focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent transition-all
   ${error ? "border-red-300 bg-red-50" : "border-gray-200"}`;

export const LEAVE_TYPES = [
  { value: "casual", label: "Casual Leave", balance: 8,  color: "bg-blue-50 text-blue-700 border-blue-200"   },
  { value: "sick",   label: "Sick Leave",   balance: 6,  color: "bg-red-50 text-red-700 border-red-200"       },
  { value: "earned", label: "Earned Leave", balance: 12, color: "bg-green-50 text-green-700 border-green-200" },
];