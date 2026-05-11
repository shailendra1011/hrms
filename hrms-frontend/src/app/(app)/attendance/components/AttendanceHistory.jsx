"use client";

const STATUS_STYLE = {
  present: { color: "#16a34a", bg: "#dcfce7", label: "Present" },
  late:    { color: "#d97706", bg: "#fef3c7", label: "Late"    },
  absent:  { color: "#dc2626", bg: "#fee2e2", label: "Absent"  },
};

export default function AttendanceHistory({ history = [] }) {
  return (
    <div style={{
      background: "#fff", border: "1px solid #e8eaed", borderRadius: 16,
      overflow: "hidden", fontFamily: "'Plus Jakarta Sans', sans-serif",
    }}>
      <div style={{ padding: "18px 22px 14px", borderBottom: "1px solid #f0f2f5", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <p style={{ fontSize: 14, fontWeight: 700, color: "#1a1d23", margin: 0 }}>Attendance History</p>
        <span style={{ fontSize: 12, color: "#9ca3af" }}>Last {history.length} days</span>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#fafafa" }}>
            {["Date", "Punch In", "Punch Out", "Hours Worked", "Status"].map((h) => (
              <th key={h} style={{
                padding: "10px 20px", textAlign: "left",
                fontSize: 11, fontWeight: 700, color: "#6b7280",
                letterSpacing: 0.8, textTransform: "uppercase",
                borderBottom: "1px solid #e8eaed",
              }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {history.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ padding: 32, textAlign: "center", color: "#9ca3af", fontSize: 13 }}>
                No history available.
              </td>
            </tr>
          ) : (
            history.map((row, i) => {
              const sc = STATUS_STYLE[row.status] || STATUS_STYLE.present;
              return (
                <tr key={i} style={{ borderBottom: "1px solid #f9fafb" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#fafafa"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <td style={{ padding: "14px 20px", fontSize: 13, fontWeight: 600, color: "#1a1d23" }}>
                    {row.date}
                  </td>
                  <td style={{ padding: "14px 20px", fontSize: 13, color: "#374151", fontVariantNumeric: "tabular-nums" }}>
                    {row.punchIn}
                  </td>
                  <td style={{ padding: "14px 20px", fontSize: 13, color: "#374151", fontVariantNumeric: "tabular-nums" }}>
                    {row.punchOut}
                  </td>
                  <td style={{ padding: "14px 20px", fontSize: 13, fontWeight: 600, color: "#1a1d23", fontVariantNumeric: "tabular-nums" }}>
                    {row.hours}
                  </td>
                  <td style={{ padding: "14px 20px" }}>
                    <span style={{
                      background: sc.bg, color: sc.color,
                      borderRadius: 20, padding: "4px 12px",
                      fontSize: 12, fontWeight: 600,
                    }}>
                      {sc.label}
                    </span>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}