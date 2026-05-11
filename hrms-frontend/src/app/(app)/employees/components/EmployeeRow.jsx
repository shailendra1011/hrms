import { useState, useRef, useEffect } from "react";
import { MoreHorizontal, Eye, Pencil, Trash2 } from "lucide-react";

const statusStyles = {
  Active: "bg-green-50 text-green-700 border border-green-200",
  "On Leave": "bg-amber-50 text-amber-700 border border-amber-200",
  Inactive: "bg-red-50 text-red-600 border border-red-200",
};

export default function EmployeeRow({ emp, onView, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <tr className="border-b border-gray-50 hover:bg-[#FAFAF7]">
      {/* EMPLOYEE */}
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center text-[12px] font-bold ${emp.avatarBg}`}
          >
            {emp.avatar}
          </div>
          <div>
            <p className="text-[13px] font-medium text-[#1E2A3A]">{emp.name}</p>
            <p className="text-[12px] text-slate-400">{emp.role}</p>
          </div>
        </div>
      </td>

      {/* DEPARTMENT */}
      <td className="px-5 py-3.5">
        <span className="text-[12px] bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">
          {emp.department}
        </span>
      </td>

      {/* CONTACT */}
      <td className="px-5 py-3.5">
        <div>
          <p className="text-[12px] text-slate-500">{emp.email}</p>
          <p className="text-[12px] text-slate-500">{emp.phone}</p>
        </div>
      </td>

      {/* JOINED */}
      <td className="px-5 py-3.5 text-[13px] text-slate-500">{emp.joined}</td>

      {/* STATUS */}
      <td className="px-5 py-3.5">
        <span
          className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${statusStyles[emp.status]}`}
        >
          {emp.status}
        </span>
      </td>

      {/* ACTIONS */}
      <td className="px-5 py-3.5">
        <div className="relative flex justify-center" ref={menuRef}>
          {/* Three-dot button */}
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="w-7 h-7 flex items-center justify-center rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <MoreHorizontal size={16} />
          </button>

          {/* Dropdown menu */}
          {open && (
            <div className="absolute right-0 top-8 z-50 w-40 bg-white rounded-lg shadow-lg border border-gray-100 py-1 animate-in fade-in slide-in-from-top-1 duration-100">
              <button
                onClick={() => { onView?.(emp); setOpen(false); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
              >
                <Eye size={13} className="text-slate-400" />
                View Detail
              </button>

              <button
                onClick={() => { onEdit?.(emp); setOpen(false); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
              >
                <Pencil size={13} className="text-slate-400" />
                Edit
              </button>

              <div className="my-1 border-t border-gray-100" />

              <button
                onClick={() => { onDelete?.(emp); setOpen(false); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors"
              >
                <Trash2 size={13} />
                Delete
              </button>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
}