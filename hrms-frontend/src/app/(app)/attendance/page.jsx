"use client";

import { useState, useEffect, useCallback } from "react";
import PunchCard from "./components/PunchCard";
import EmployeeInfoCard from "./components/EmployeeInfoCard";
import AttendanceStats from "./components/AttendanceStats";
import AttendanceHistory from "./components/AttendanceHistory";

const EMPLOYEE = {
  id: "EMP-2041",
  name: "Arjun Mehta",
  role: "Senior Software Engineer",
  department: "Engineering",
  avatar: "AM",
  shift: "09:00 AM – 06:00 PM",
  manager: "Priya Sharma",
  location: "Gurugram HQ",
  email: "arjun.mehta@company.com",
  phone: "+91 98765 43210",
};

const HISTORY = [
  { date: "Thu, May 7",  punchIn: "09:02 AM", punchOut: "06:08 PM", hours: "9h 06m", status: "present" },
  { date: "Wed, May 6",  punchIn: "08:58 AM", punchOut: "06:01 PM", hours: "9h 03m", status: "present" },
  { date: "Tue, May 5",  punchIn: "09:15 AM", punchOut: "06:20 PM", hours: "9h 05m", status: "late"    },
  { date: "Mon, May 4",  punchIn: "—",        punchOut: "—",        hours: "0h",     status: "absent"  },
  { date: "Fri, May 2",  punchIn: "09:00 AM", punchOut: "06:00 PM", hours: "9h 00m", status: "present" },
];

const STATS = { present: 18, absent: 2, late: 3, avgHours: "9h 2m" };

export default function EmployeeDashboardPage() {
  const [now, setNow]                 = useState(new Date());
  const [status, setStatus]           = useState("out");
  const [punchInTime, setPunchInTime] = useState(null);
  const [punchOutTime, setPunchOutTime] = useState(null);
  const [todayLogs, setTodayLogs]     = useState([]);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const handlePunchIn = () => {
    const t = new Date();
    setPunchInTime(t);
    setPunchOutTime(null);
    setStatus("in");
    setTodayLogs((p) => [...p, { type: "punch_in", time: t }]);
  };

  const handlePunchOut = () => {
    const t = new Date();
    setPunchOutTime(t);
    setStatus("out");
    setTodayLogs((p) => [...p, { type: "punch_out", time: t }]);
  };

  return (
    <div className="min-h-screen bg-[#F4F5F7] p-6 space-y-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* TOP ROW — Punch card + Employee Info */}
      <div className="grid gap-5" style={{ gridTemplateColumns: "1fr 340px" }}>
        <PunchCard
          status={status}
          punchInTime={punchInTime}
          punchOutTime={punchOutTime}
          currentTime={now}
          todayLogs={todayLogs}
          onPunchIn={handlePunchIn}
          onPunchOut={handlePunchOut}
        />
        <div className="flex flex-col gap-5">
          <EmployeeInfoCard employee={EMPLOYEE} status={status} currentTime={now} />
          <AttendanceStats stats={STATS} />
        </div>
      </div>

      {/* BOTTOM ROW — History */}
      <AttendanceHistory history={HISTORY} />
    </div>
  );
}