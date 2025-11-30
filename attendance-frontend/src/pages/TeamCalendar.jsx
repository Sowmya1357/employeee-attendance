import { useEffect, useState } from "react";
import api from "../api/api";
import Calendar from "react-calendar";
import dayjs from "dayjs";
import 'react-calendar/dist/Calendar.css'; // Ensure standard calendar styles are imported

export default function TeamCalendar() {
  const [records, setRecords] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [dailyRecords, setDailyRecords] = useState([]);

  // Helper to load all attendance history for calendar visualization
  const loadAllHistory = async () => {
    try {
      // Endpoint: GET /api/attendance/all
      const res = await api.get("/attendance/all"); 
      setRecords(res.data);
    } catch (err) {
      console.error("Failed to load team calendar data:", err);
      alert("Failed to load team calendar data");
    }
  };

  useEffect(() => {
    loadAllHistory();
  }, []);

  // Match a date with ANY attendance record
  const getDailyStatus = (date) => {
    const d = dayjs(date).format("YYYY-MM-DD");
    return records.filter((r) => r.date === d);
  };

  // Get tile color based on the worst status for the day (Red > Orange > Yellow > Green)
  const tileClassName = ({ date, view }) => {
    if (view === "month") {
      const dailyRecords = getDailyStatus(date);
      if (dailyRecords.length === 0) return "";
      
      const statuses = dailyRecords.map(r => r.status);
      
      // Apply aesthetic colors with subtle shadow and border
      if (statuses.includes("absent")) return "bg-red-100 border-l-4 border-red-500 font-semibold";
      if (statuses.includes("late")) return "bg-yellow-100 border-l-4 border-yellow-500 font-semibold";
      if (statuses.includes("half-day")) return "bg-orange-100 border-l-4 border-orange-500 font-semibold";
      
      // Default to green if only "present" records exist
      return "bg-green-100 border-l-4 border-green-500 font-semibold"; 
    }
  };

  const onDateClick = (date) => {
    const info = getDailyStatus(date);
    setSelectedDate(dayjs(date).format("MMM DD, YYYY"));
    setDailyRecords(info);
  };
  
  // Helper to format ISO time strings from backend
  const formatTime = (isoTime) => isoTime ? dayjs(isoTime).format('h:mm:ss A') : "-";
  

  return (
    <div className="p-6 space-y-8">
      {/* Title with Gradient */}
      <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
        Team Attendance Calendar View
      </h1>

      {/* Calendar and Legend container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Calendar (Applied aesthetic container) */}
        <div className="bg-white p-4 rounded-2xl shadow-xl border border-emerald-100 md:col-span-2">
            <div className="custom-calendar-container">
                <Calendar
                    onClickDay={onDateClick}
                    tileClassName={tileClassName}
                />
            </div>
        </div>

        {/* Sidebar/Info Panel */}
        <div className="md:col-span-1 space-y-6">
            
            {/* Legend (Applied aesthetic) */}
            <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200">
                <h3 className="font-semibold text-gray-800 mb-3">Legend</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                    <span className="flex items-center gap-2"><div className="w-4 h-4 rounded border border-green-500 bg-green-100" /> Present (All)</span>
                    <span className="flex items-center gap-2"><div className="w-4 h-4 rounded border border-red-500 bg-red-100" /> Absent (Any)</span>
                    <span className="flex items-center gap-2"><div className="w-4 h-4 rounded border border-yellow-500 bg-yellow-100" /> Late (Any)</span>
                    <span className="flex items-center gap-2"><div className="w-4 h-4 rounded border border-orange-500 bg-orange-100" /> Half Day (Any)</span>
                </div>
            </div>

            {/* Selected Date Details (Applied aesthetic container) */}
            {selectedDate && (
                <div className="bg-white p-5 rounded-xl shadow-lg border-l-4 border-emerald-500">
                    <h2 className="text-xl font-bold mb-3 text-gray-800">Records for {selectedDate}</h2>
                    
                    {dailyRecords.length === 0 ? (
                        <p>No attendance records for this date.</p>
                    ) : (
                        <ul className="list-disc list-inside text-gray-700 space-y-2">
                            {dailyRecords.map((r) => (
                                <li key={r._id}>
                                    {/* Safely display user name using optional chaining */}
                                    <b>{r.userId?.name || 'N/A'}:</b> 
                                    <span className="capitalize font-semibold ml-1">{r.status}</span> 
                                    (In: {formatTime(r.checkInTime)})
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </div>
      </div>
    </div>
  );
}