import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  return (
    <div className="flex items-center justify-between bg-white border border-gray-100 rounded-xl px-5 py-4">
      {/* LEFT */}

      <p className="text-[13px] text-slate-500">
        Page{" "}
        <span className="font-semibold text-[#1E2A3A]">
          {currentPage}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-[#1E2A3A]">
          {totalPages}
        </span>
      </p>

      {/* BUTTONS */}

      <div className="flex items-center gap-2">
        {/* PREVIOUS */}

        <button
          disabled={currentPage === 1}
          onClick={() =>
            onPageChange(
              currentPage - 1
            )
          }
          className={`h-9 w-9 rounded-lg border flex items-center justify-center transition ${
            currentPage === 1
              ? "border-gray-100 text-slate-300 cursor-not-allowed"
              : "border-gray-200 text-slate-600 hover:bg-[#FAFAF7]"
          }`}
        >
          <ChevronLeftIcon className="h-4 w-4" />
        </button>

        {/* PAGE NUMBERS */}

        {Array.from(
          { length: totalPages },
          (_, i) => i + 1
        ).map((page) => (
          <button
            key={page}
            onClick={() =>
              onPageChange(page)
            }
            className={`h-9 min-w-[36px] px-3 rounded-lg text-[13px] font-medium transition ${
              currentPage === page
                ? "bg-[#1E2A3A] text-white"
                : "bg-white border border-gray-200 text-slate-600 hover:bg-[#FAFAF7]"
            }`}
          >
            {page}
          </button>
        ))}

        {/* NEXT */}

        <button
          disabled={
            currentPage ===
            totalPages
          }
          onClick={() =>
            onPageChange(
              currentPage + 1
            )
          }
          className={`h-9 w-9 rounded-lg border flex items-center justify-center transition ${
            currentPage ===
            totalPages
              ? "border-gray-100 text-slate-300 cursor-not-allowed"
              : "border-gray-200 text-slate-600 hover:bg-[#FAFAF7]"
          }`}
        >
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}