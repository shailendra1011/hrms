import {
  MagnifyingGlassIcon,
  FunnelIcon,
} from "@heroicons/react/24/outline";

const departmentList = ["Engineering", "Product", "Design", "HR", "Analytics", "Finance", "Sales"];
const departments = ["All", ...departmentList];

export default function EmployeeFilters({
  search,
  setSearch,
  dept,
  setDept,
}) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex items-center gap-3 flex-wrap">
      {/* SEARCH */}

      <div className="flex items-center gap-2 bg-[#FAFAF7] border border-gray-200 rounded-lg px-3 h-9 flex-1 max-w-xs">
        <MagnifyingGlassIcon className="h-4 w-4 text-slate-400" />

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="flex-1 bg-transparent outline-none text-[13px]"
        />
      </div>

      {/* FILTER */}

      <div className="flex items-center gap-2 flex-wrap">
        <FunnelIcon className="h-4 w-4 text-slate-400" />

        {departments.map((d) => (
          <button
            key={d}
            onClick={() =>
              setDept(d)
            }
            className={`text-[12px] px-3 py-1.5 rounded-lg border ${
              dept === d
                ? "bg-[#1E2A3A] text-white"
                : "bg-white text-slate-500 border-gray-200"
            }`}
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  );
}