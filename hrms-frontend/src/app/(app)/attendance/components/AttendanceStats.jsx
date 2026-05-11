"use client";

export default function AttendanceStats({ stats = { present: 0, absent: 0, late: 0, avgHours: "0h" } }) {
  const total = stats.present + stats.absent + stats.late;
  const presentPct = total ? Math.round((stats.present / total) * 100) : 0;

  const cards = [
    { label: "Present",   value: stats.present,  color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0" },
    { label: "Absent",    value: stats.absent,   color: "#dc2626", bg: "#fef2f2", border: "#fecaca" },
    { label: "Late",      value: stats.late,     color: "#d97706", bg: "#fffbeb", border: "#fde68a" },
    { label: "Avg / Day", value: stats.avgHours, color: "#2563eb", bg: "#eff6ff", border: "#bfdbfe" },
  ];

  return (
    <div style={{
      background: "#fff", border: "1px solid #e8eaed", borderRadius: 16,
      padding: 20, fontFamily: "'Plus Jakarta Sans', sans-serif",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <p style={{ fontSize: 13, fontWeight: 700, color: "#1a1d23", margin: 0 }}>This Month</p>
        <span style={{
          background: "#f0fdf4", color: "#16a34a",
          borderRadius: 20, padding: "3px 10px", fontSize: 12, fontWeight: 600,
        }}>
          {presentPct}% attendance
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {cards.map(({ label, value, color, bg, border }) => (
          <div key={label} style={{
            background: bg, border: `1px solid ${border}`,
            borderRadius: 12, padding: "12px 14px",
          }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 0.8, margin: 0 }}>
              {label}
            </p>
            <p style={{ fontSize: 22, fontWeight: 800, color, margin: "5px 0 0" }}>{value}</p>
          </div>
        ))}
      </div>

      {/* Mini bar */}
      <div style={{ marginTop: 14 }}>
        <div style={{ display: "flex", height: 6, borderRadius: 6, overflow: "hidden", gap: 2 }}>
          <div style={{ flex: stats.present, background: "#16a34a", borderRadius: 6 }} />
          <div style={{ flex: stats.late,    background: "#f59e0b", borderRadius: 6 }} />
          <div style={{ flex: stats.absent,  background: "#ef4444", borderRadius: 6 }} />
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 7 }}>
          {[["#16a34a","Present"],["#f59e0b","Late"],["#ef4444","Absent"]].map(([c, l]) => (
            <div key={l} style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
              <span style={{ fontSize: 11, color: "#9ca3af" }}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}