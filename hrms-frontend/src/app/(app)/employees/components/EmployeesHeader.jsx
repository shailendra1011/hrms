import { PlusIcon } from "@heroicons/react/24/outline";

export default function EmployeesHeader({
  total,
  onAdd,
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h2
          className="text-[22px] font-semibold text-[#1E2A3A]"
          style={{
            fontFamily:
              "'Sora', sans-serif",
          }}
        >
          Employees
        </h2>

        <p className="text-[13px] text-slate-400 mt-1">
          {total} total employees
        </p>
      </div>

      <button
        onClick={onAdd}
        className="flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-[#1E2A3A] text-[13px] font-semibold px-4 py-2.5 rounded-lg"
      >
        <PlusIcon className="h-4 w-4" />
        Add Employee
      </button>
    </div>
  );
}