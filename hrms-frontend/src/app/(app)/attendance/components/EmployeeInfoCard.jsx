"use client";

const STATUS_LABEL = {
  out: { label: "Not Punched In", color: "#dc2626", bg: "#fee2e2" },
  in:  { label: "Working",        color: "#16a34a", bg: "#dcfce7" },
};

export default function EmployeeInfoCard({ employee, status, currentTime }) {
  const cur = STATUS_LABEL[status] || STATUS_LABEL.out;

  const rows = [
    { icon: "🏢", label: "Department", val: employee.department },
    { icon: "📍", label: "Location",   val: employee.location },
    { icon: "⏰", label: "Shift",      val: employee.shift },
    { icon: "👤", label: "Manager",    val: employee.manager },
    { icon: "✉️", label: "Email",      val: employee.email },
    { icon: "📱", label: "Phone",      val: employee.phone },
  ];

  return (
    <div style={{
      background: "#fff", border: "1px solid #e8eaed", borderRadius: 16,
      overflow: "hidden", fontFamily: "'Plus Jakarta Sans', sans-serif",
    }}>
      {/* Top band */}
      <div style={{ background: "#1a1d23", padding: "22px 22px 18px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{
            width: 52, height: 52, borderRadius: "50%",
            background: "#f5a623", display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: 17, fontWeight: 800, color: "#fff", flexShrink: 0,
          }}>
            {employee.avatar}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 16, fontWeight: 800, color: "#fff", margin: 0 }}>{employee.name}</p>
            <p style={{ fontSize: 12, color: "#9ca3af", margin: "3px 0 8px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {employee.role}
            </p>
            <span style={{
              background: cur.bg, color: cur.color,
              borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600,
            }}>
              {cur.label}
            </span>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <p style={{ fontSize: 10, color: "#6b7280", textTransform: "uppercase", letterSpacing: 0.8, margin: 0 }}>ID</p>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#f5a623", margin: "2px 0 0", fontFamily: "monospace" }}>{employee.id}</p>
          </div>
        </div>
      </div>

      {/* Info rows */}
      <div style={{ padding: "6px 0" }}>
        {rows.map(({ icon, label, val }) => (
          <div key={label} style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "9px 20px",
            borderBottom: "1px solid #f9fafb",
          }}>
            <span style={{ fontSize: 14, width: 20, textAlign: "center" }}>{icon}</span>
            <span style={{ fontSize: 12, color: "#9ca3af", width: 80, flexShrink: 0 }}>{label}</span>
            <span style={{ fontSize: 13, color: "#1a1d23", fontWeight: 500, flex: 1, textAlign: "right" }}>{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}