export default function EmployeeStats({
    employeeList,
}) {
    const stats = [
        {
            label: "Total",
            value: employeeList.length,
            color: "text-[#1E2A3A]",
            bg: "bg-white",
        },

        {
            label: "Active",
            value:
                employeeList.filter(
                    (e) =>
                        e.status ===
                        "Active"
                ).length,
            color: "text-green-700",
            bg: "bg-green-50",
        },

        {
            label: "On Leave",
            value:
                employeeList.filter(
                    (e) =>
                        e.status ===
                        "On Leave"
                ).length,
            color: "text-amber-700",
            bg: "bg-amber-50",
        },

        {
            label: "Inactive",
            value:
                employeeList.filter(
                    (e) =>
                        e.status ===
                        "Inactive"
                ).length,
            color: "text-red-600",
            bg: "bg-red-50",
        },
    ];

    return (
        <div className="grid grid-cols-4 gap-3">
            {stats.map((s) => (
                <div
                    key={s.label}
                    className={`${s.bg} border border-gray-100 rounded-xl px-4 py-3 flex items-center justify-between`}
                >
                    <span className="text-[12px] text-slate-500">
                        {s.label}
                    </span>

                    <span
                        className={`text-[20px] font-semibold ${s.color}`}
                    >
                        {s.value}
                    </span>
                </div>
            ))}
        </div>
    );
}