"use client";

const STATUS = {
  out:   { label: "Not Punched In", color: "#6b7280",  ring: "#e5e7eb" },
  in:    { label: "Working",        color: "#16a34a",  ring: "#bbf7d0" },
};

export default function PunchCard({
  status, punchInTime, punchOutTime, currentTime, todayLogs = [],
  onPunchIn, onPunchOut,
}) {
  const cur = STATUS[status] || STATUS.out;

  const fmt = (d) =>
    d?.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) ?? "—";

  const fmtDate = (d) =>
    d?.toLocaleDateString("en-IN", { weekday: "long", day: "2-digit", month: "long", year: "numeric" }) ?? "";

  const workDuration = () => {
    if (!punchInTime) return null;
    const end = punchOutTime || currentTime;
    const secs = Math.floor((end - punchInTime) / 1000);
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const LOG_META = {
    punch_in:  { label: "Punched in",  icon: "▶", color: "#16a34a", bg: "#dcfce7" },
    punch_out: { label: "Punched out", icon: "■", color: "#dc2626", bg: "#fee2e2" },
  };

  return (
    <div style={{
      background: "#fff", border: "1px solid #e8eaed", borderRadius: 16,
      padding: 28, fontFamily: "'Plus Jakarta Sans', sans-serif",
      display: "flex", flexDirection: "column", gap: 24,
    }}>

      {/* Date + Status */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <p style={{ fontSize: 13, color: "#9ca3af", margin: 0 }}>Today</p>
          <p style={{ fontSize: 15, fontWeight: 700, color: "#1a1d23", margin: "3px 0 0" }}>
            {fmtDate(currentTime)}
          </p>
        </div>
        <div style={{
          display: "flex", alignItems: "center", gap: 7,
          background: status === "in" ? "#dcfce7" : "#f3f4f6",
          borderRadius: 20, padding: "6px 14px",
        }}>
          <span style={{
            width: 8, height: 8, borderRadius: "50%", background: cur.color,
            boxShadow: status === "in" ? `0 0 0 3px ${cur.ring}` : "none",
            display: "inline-block",
          }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: cur.color }}>{cur.label}</span>
        </div>
      </div>

      {/* Live Clock */}
      <div style={{ textAlign: "center", padding: "8px 0" }}>
        <p style={{
          fontSize: 56, fontWeight: 800, letterSpacing: 2,
          color: "#1a1d23", margin: 0, fontVariantNumeric: "tabular-nums",
          lineHeight: 1,
        }}>
          {fmt(currentTime)}
        </p>
        {workDuration() && (
          <p style={{ fontSize: 13, color: "#9ca3af", marginTop: 8 }}>
            Duration: <strong style={{ color: "#1a1d23" }}>{workDuration()}</strong>
          </p>
        )}
      </div>

      {/* Punch In/Out times */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {[
          { label: "Punch In",  val: punchInTime  ? fmt(punchInTime)  : "—", color: "#16a34a", bg: "#f0fdf4" },
          { label: "Punch Out", val: punchOutTime ? fmt(punchOutTime) : "—", color: "#dc2626", bg: "#fef2f2" },
        ].map(({ label, val, color, bg }) => (
          <div key={label} style={{ background: bg, borderRadius: 12, padding: "14px 18px" }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 0.8, margin: 0 }}>{label}</p>
            <p style={{ fontSize: 20, fontWeight: 800, color, margin: "5px 0 0", fontVariantNumeric: "tabular-nums" }}>{val}</p>
          </div>
        ))}
      </div>

      {/* Action Button */}
      <div>
        {status === "out" ? (
          <button onClick={onPunchIn} style={{
            width: "100%", padding: "14px", borderRadius: 12, border: "none",
            background: "#16a34a", color: "#fff", fontSize: 15, fontWeight: 700,
            cursor: "pointer", fontFamily: "inherit", letterSpacing: 0.3,
            boxShadow: "0 4px 14px rgba(22,163,74,0.25)",
            transition: "opacity 0.15s",
          }}>
            ▶ &nbsp; Punch In
          </button>
        ) : (
          <button onClick={onPunchOut} style={{
            width: "100%", padding: "14px", borderRadius: 12, border: "none",
            background: "#dc2626", color: "#fff", fontSize: 15, fontWeight: 700,
            cursor: "pointer", fontFamily: "inherit", letterSpacing: 0.3,
            boxShadow: "0 4px 14px rgba(220,38,38,0.25)",
            transition: "opacity 0.15s",
          }}>
            ■ &nbsp; Punch Out
          </button>
        )}
      </div>

      {/* Today's log */}
      {todayLogs.length > 0 && (
        <div style={{ borderTop: "1px solid #f0f2f5", paddingTop: 16 }}>
          <p style={{ fontSize: 11, fontWeight: 600, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 10 }}>
            Today's Activity
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[...todayLogs].reverse().map((log, i) => {
              const m = LOG_META[log.type];
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{
                    background: m.bg, color: m.color,
                    borderRadius: 20, padding: "3px 10px", fontSize: 12, fontWeight: 600,
                  }}>
                    {m.icon} {m.label}
                  </span>
                  <span style={{ fontSize: 13, color: "#6b7280", fontVariantNumeric: "tabular-nums" }}>
                    {log.time?.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}