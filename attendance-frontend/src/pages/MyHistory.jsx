import { useEffect, useState } from "react";
import api from "../api/api";
import Calendar from "react-calendar";
import dayjs from "dayjs";
import 'react-calendar/dist/Calendar.css'; // Ensure standard calendar styles are imported

export default function MyHistory() {
  const [records, setRecords] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedInfo, setSelectedInfo] = useState(null);

  const loadHistory = async (month, year) => {
    try {
      // NOTE: The backend endpoint /attendance/my-history must support month and year query filters
      const res = await api.get(`/attendance/my-history?month=${month}&year=${year}`);
      setRecords(res.data);
    } catch (err) {
      console.error("Failed to load history:", err);
      alert("Failed to load history");
    }
  };

  useEffect(() => {
    const now = new Date();
    // Default to loading the current month
    loadHistory(now.getMonth() + 1, now.getFullYear()); 
  }, []);

  // Match a date with attendance record
  const getStatus = (date) => {
    // Format the date to match the YYYY-MM-DD string format used in the backend
    const d = dayjs(date).format("YYYY-MM-DD");
    return records.find((r) => r.date === d);
  };

  // Get tile color (Color coding: Green (Present), Red (Absent), Yellow (Late), Orange (Half Day))
  const tileClassName = ({ date, view }) => {
    if (view === "month") {
      const record = getStatus(date);
      if (!record) return "";

      switch (record.status) {
        // Use custom backgrounds and borders for a cleaner look
        case "present":
          return "bg-green-100 border-l-4 border-green-500 font-semibold";
        case "absent":
          return "bg-red-100 border-l-4 border-red-500 font-semibold";
        case "late":
          return "bg-yellow-100 border-l-4 border-yellow-500 font-semibold";
        case "half-day":
          return "bg-orange-100 border-l-4 border-orange-500 font-semibold";
        default:
          return "";
      }
    }
  };

  const onDateClick = (date) => {
    // Click on date to see details
    const info = getStatus(date);
    setSelectedDate(dayjs(date).format("MMM DD, YYYY"));
    setSelectedInfo(info || { 
        status: "No record", 
        checkInTime: "-", 
        checkOutTime: "-",
        totalHours: "-"
    });
  };

  // Helper to format ISO time strings from backend
  const formatTime = (isoTime) => isoTime ? dayjs(isoTime).format('h:mm:ss A') : "-";
  
  return (
    <div className="p-6 space-y-8">
      {/* Title with Gradient */}
      <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
        My Attendance History
      </h1>

      {/* Calendar and Legend container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Calendar (Applied aesthetic container) */}
        <div className="bg-white p-4 rounded-2xl shadow-xl border border-emerald-100 md:col-span-2">
            {/* Custom class to scope calendar styling for better look */}
            <div className="custom-calendar-container">
                <Calendar
                    onClickDay={onDateClick}
                    tileClassName={tileClassName}
                    // Optional: Update history when user changes month/year
                    onActiveStartDateChange={({ activeStartDate, view }) => {
                        if (view === 'month') {
                            loadHistory(activeStartDate.getMonth() + 1, activeStartDate.getFullYear());
                        }
                    }}
                />
            </div>
        </div>
        
        {/* Sidebar/Info Panel */}
        <div className="md:col-span-1 space-y-6">
            
            {/* Legend (Applied aesthetic) */}
            <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200">
                <h3 className="font-semibold text-gray-800 mb-3">Legend</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                    <span className="flex items-center gap-2"><div className="w-4 h-4 rounded border border-green-500 bg-green-100" /> Present</span>
                    <span className="flex items-center gap-2"><div className="w-4 h-4 rounded border border-red-500 bg-red-100" /> Absent</span>
                    <span className="flex items-center gap-2"><div className="w-4 h-4 rounded border border-yellow-500 bg-yellow-100" /> Late</span>
                    <span className="flex items-center gap-2"><div className="w-4 h-4 rounded border border-orange-500 bg-orange-100" /> Half Day</span>
                </div>
            </div>

            {/* Selected Date Info (Applied aesthetic container) */}
            {selectedDate && (
                <div className="bg-white p-5 rounded-xl shadow-lg border-l-4 border-emerald-500">
                    <h2 className="text-xl font-bold mb-3 text-gray-800">Details for {selectedDate}</h2>
                    <p className="mb-1"><b>Status:</b> <span className="font-semibold capitalize">{selectedInfo?.status}</span></p>
                    <p className="mb-1"><b>Check-In:</b> {formatTime(selectedInfo?.checkInTime)}</p>
                    <p className="mb-1"><b>Check-Out:</b> {formatTime(selectedInfo?.checkOutTime)}</p>
                    <p className="pt-2 mt-2 border-t"><b>Total Hours:</b> {selectedInfo?.totalHours ? selectedInfo.totalHours.toFixed(2) : "-"}</p>
                </div>
            )}
            
            {/* Month Filter (Filter by month) */}
            <div className="bg-white p-5 rounded-xl shadow-lg border border-gray-200">
                <h3 className="font-semibold text-gray-800 mb-3">Filter History</h3>
                <select
                    className="border-2 border-gray-200 p-3 w-full rounded-xl focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all outline-none"
                    onChange={(e) => {
                        const [year, month] = e.target.value.split("-");
                        loadHistory(month, year);
                    }}
                >
                    <option value="">Select Month (Current Year)</option>
                    <option value="2025-1">January</option>
                    <option value="2025-2">February</option>
                    <option value="2025-3">March</option>
                    <option value="2025-4">April</option>
                    <option value="2025-5">May</option>
                    <option value="2025-6">June</option>
                    <option value="2025-7">July</option>
                    <option value="2025-8">August</option>
                    <option value="2025-9">September</option>
                    <option value="2025-10">October</option>
                    <option value="2025-11">November</option>
                    <option value="2025-12">December</option>
                </select>
            </div>
            
        </div>
      </div>
    </div>
  );
}