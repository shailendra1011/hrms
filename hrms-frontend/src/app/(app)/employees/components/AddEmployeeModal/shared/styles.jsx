export const inputCls = (error) =>
  `w-full h-9 rounded-lg border px-3 text-[13px] text-[#1E2A3A] bg-[#FAFAF7]
   focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent transition-all
   ${error ? "border-red-300 bg-red-50" : "border-gray-200"}`;

export const selectCls = (error) =>
  `w-full h-9 rounded-lg border px-3 text-[13px] text-[#1E2A3A] bg-[#FAFAF7]
   focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent transition-all
   ${error ? "border-red-300 bg-red-50" : "border-gray-200"}`;