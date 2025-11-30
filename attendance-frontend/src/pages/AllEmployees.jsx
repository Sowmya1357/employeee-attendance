import { useEffect, useState } from "react";
import api from "../api/api";
import dayjs from "dayjs";

export default function AllEmployees() {
  const [records, setRecords] = useState([]);
  const [filters, setFilters] = useState({ employeeId: "", date: "", status: "" });

  const loadRecords = async () => {
    try {
      const query = new URLSearchParams(filters).toString();
      // Endpoint: GET /api/attendance/all?{query}
      const res = await api.get(`/attendance/all?${query}`); 
      setRecords(res.data);
    } catch (err) {
      console.error("Failed to load all attendance records:", err);
      // More descriptive error handling
      alert("Failed to load attendance records. Check server connection.");
    }
  };

  useEffect(() => {
    loadRecords();
  }, [filters]); 

  const updateFilter = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };
  
  // Helper function for status color coding
  const getStatusClass = (status) => {
      switch (status) {
          case 'present': return 'text-green-600 bg-green-50';
          case 'late': return 'text-yellow-600 bg-yellow-50';
          case 'half-day': return 'text-orange-600 bg-orange-50';
          case 'absent': return 'text-red-600 bg-red-50';
          default: return 'text-gray-600';
      }
  }

  return (
    <div className="p-6 space-y-8">
        
      {/* Title */}
      <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
        All Employees Attendance
      </h1>

      {/* Filter Bar - Applied aesthetic containers */}
      <div className="bg-white p-6 rounded-2xl shadow-xl border border-emerald-100 grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          type="text"
          name="employeeId"
          placeholder="Filter by Employee ID"
          className="border-2 border-gray-200 p-3 w-full rounded-xl focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all outline-none"
          value={filters.employeeId}
          onChange={updateFilter}
        />
        <input
          type="date"
          name="date"
          placeholder="Filter by Date"
          className="border-2 border-gray-200 p-3 w-full rounded-xl focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all outline-none"
          value={filters.date}
          onChange={updateFilter}
        />
        <select
          name="status"
          className="border-2 border-gray-200 p-3 w-full rounded-xl focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all outline-none"
          value={filters.status}
          onChange={updateFilter}
        >
          <option value="">Filter by Status</option>
          <option value="present">Present</option>
          <option value="absent">Absent</option>
          <option value="late">Late</option>
          <option value="half-day">Half Day</option>
        </select>
        <button 
            onClick={() => setFilters({ employeeId: "", date: "", status: "" })}
            className="p-3 bg-gray-500 text-white rounded-xl font-semibold hover:bg-gray-600 transition-all shadow transform hover:-translate-y-0.5"
        >
            Clear Filters
        </button>
      </div>

      {/* Attendance Table - Applied aesthetic container and table styling */}
      <div className="bg-white shadow-xl p-5 rounded-2xl border border-emerald-100 overflow-x-auto">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Attendance Records ({records.length} found)</h3>
        
        {records.length === 0 ? (
          <p className="p-4 text-center text-gray-500">No records found matching filters.</p>
        ) : (
          <table className="min-w-full">
            <thead>
              <tr className="bg-emerald-50 text-left text-gray-700">
                <th className="p-3 border-b-2 border-emerald-100 rounded-tl-xl">ID</th>
                <th className="p-3 border-b-2 border-emerald-100">Name</th>
                <th className="p-3 border-b-2 border-emerald-100">Date</th>
                <th className="p-3 border-b-2 border-emerald-100">Status</th>
                <th className="p-3 border-b-2 border-emerald-100">In</th>
                <th className="p-3 border-b-2 border-emerald-100">Out</th>
                <th className="p-3 border-b-2 border-emerald-100 rounded-tr-xl">Hours</th>
              </tr>
            </thead>
            <tbody>
              {records.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="p-3 border-b text-gray-700 font-medium">{item.userId.employeeId}</td>
                  <td className="p-3 border-b text-gray-700">{item.userId.name}</td>
                  <td className="p-3 border-b text-gray-700">{dayjs(item.date).format("MMM DD, YYYY")}</td>
                  <td className="p-3 border-b">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusClass(item.status)} capitalize`}>
                          {item.status}
                      </span>
                  </td>
                  <td className="p-3 border-b text-gray-700">{item.checkInTime ? new Date(item.checkInTime).toLocaleTimeString() : "-"}</td>
                  <td className="p-3 border-b text-gray-700">{item.checkOutTime ? new Date(item.checkOutTime).toLocaleTimeString() : "-"}</td>
                  <td className="p-3 border-b text-gray-700">{item.totalHours ? item.totalHours.toFixed(2) : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}