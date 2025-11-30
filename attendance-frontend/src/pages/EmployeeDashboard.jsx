import { useEffect, useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs"; // Import dayjs for better date formatting

// Helper component for stat boxes 
const StatBox = ({ title, value, bg, valueColorClass }) => (
    <div className={`bg-white p-5 shadow-xl rounded-2xl border border-emerald-100`}>
        <h3 className="text-lg font-semibold mb-1 text-gray-700">{title}</h3>
        <p className={`text-3xl font-extrabold ${valueColorClass}`}>{value}</p>
    </div>
);

export default function EmployeeDashboard() {
  const [data, setData] = useState(null);
  const nav = useNavigate();

  const loadData = async () => {
    try {
      const res = await api.get("/dashboard/employee");
      setData(res.data);
    } catch (err) {
      console.error("Error loading dashboard:", err);
      // Basic session check
      if (err.response?.status === 401) {
          alert("Session expired. Please log in again.");
          nav('/');
      }
      alert("Failed to load dashboard data.");
    }
  };

  const handleCheckIn = async () => {
    try {
        await api.post("/attendance/checkin");
        alert("Check In successful!");
        loadData();
    } catch (err) {
        console.error("Check-In Error:", err);
        if (err.response && err.response.status === 400) {
            alert(err.response.data.message || "You are already checked in for today.");
        } else {
            alert("Check-In failed due to a server error. Please try again.");
        }
    }
  };

  const handleCheckOut = async () => {
    try {
        await api.post("/attendance/checkout");
        alert("Check Out recorded successfully!");
        loadData();
    } catch (err) {
        console.error("Check-Out Error:", err);
        if (err.response && err.response.status === 400) {
            alert(err.response.data.message || "Could not check out. You may have already checked out today.");
        } else {
            alert("Check-Out failed due to a server error. Please try again.");
        }
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (!data)
    return (
      <div className="p-6 text-center text-xl font-semibold">Loading…</div>
    );
    
  // Status check for button logic
  const canCheckIn = data.todayStatus === "Not Checked In";
  const canCheckOut = data.todayStatus === "Checked In";

  // Determine color for the main Status display
  const statusColor = data.todayStatus === "Checked Out" ? "text-emerald-600" :
                      data.todayStatus === "Checked In" ? "text-blue-500" : 
                      "text-red-600";
  
  return (
    // The main container should have the same gradient as the Layout/Login background 
    // This assumes the Layout already provides the overall gradient wrapper.
    <div className="p-6 space-y-8"> 
      <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
        My Dashboard
      </h1>

      {/* Today Status + Summary Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        {/* Today Status & Quick Action */}
        <div className="bg-white p-5 shadow-xl rounded-2xl border border-emerald-100 md:col-span-1">
          <h3 className="text-lg font-semibold mb-2 text-gray-700">Today's Status</h3>
          <p className={`text-2xl font-bold ${statusColor} mb-3`}>
            {data.todayStatus}
          </p>

          {canCheckOut ? (
            <button
              onClick={handleCheckOut}
              className="mt-4 p-3 bg-red-600 text-white rounded-xl w-full font-semibold hover:bg-red-700 transition-all shadow transform hover:-translate-y-0.5"
            >
              Check Out
            </button>
          ) : (
            <button
              onClick={handleCheckIn}
              className={`mt-4 p-3 text-white rounded-xl w-full font-semibold transition-all shadow ${canCheckIn ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 transform hover:-translate-y-0.5' : 'bg-gray-400 cursor-not-allowed'}`}
              disabled={!canCheckIn}
            >
              Check In
            </button>
          )}
        </div>

        {/* Monthly Summary */}
        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <StatBox title="Present Days" value={data.present} valueColorClass="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent" />
            <StatBox title="Late Days" value={data.late} valueColorClass="text-yellow-600" />
            <StatBox title="Total Hours" value={`${data.totalHours} hrs`} valueColorClass="text-blue-600" />
            {/* The remaining spot can show combined Absent/HalfDay */}
            <StatBox title="Absent / Half Day" value={data.absent + data.halfDay} valueColorClass="text-red-600" />
        </div>
      </div>

      {/* Recent Attendance (Applied aesthetic container) */}
      <div className="bg-white shadow-xl p-5 rounded-2xl border border-emerald-100 overflow-x-auto">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Last 7 Days Attendance</h3>

        {data.recent.length === 0 ? (
          <p className="p-4 text-center text-gray-500">No recent records found</p>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-emerald-50 text-left text-gray-700">
                <th className="p-3 border-b-2 border-emerald-100">Date</th>
                <th className="p-3 border-b-2 border-emerald-100">Status</th>
                <th className="p-3 border-b-2 border-emerald-100">Check-In</th>
                <th className="p-3 border-b-2 border-emerald-100">Check-Out</th>
              </tr>
            </thead>
            <tbody>
              {data.recent.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="p-3 border-b text-gray-700">{dayjs(item.date).format('MMM D, YYYY')}</td>
                  <td className={`p-3 border-b capitalize font-medium ${item.status === 'late' ? 'text-yellow-600' : item.status === 'absent' ? 'text-red-600' : 'text-green-600'}`}>{item.status}</td>
                  <td className="p-3 border-b text-gray-700">{item.checkInTime ? dayjs(item.checkInTime).format('h:mm A') : "-"}</td>
                  <td className="p-3 border-b text-gray-700">{item.checkOutTime ? dayjs(item.checkOutTime).format('h:mm A') : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Navigation Buttons (Bottom Links) */}
      <div className="flex gap-4 pt-4">
        <button
          onClick={() => nav("/employee/history")}
          className="p-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition shadow transform hover:-translate-y-0.5"
        >
          View Full History
        </button>

        <button
          onClick={() => nav("/employee/profile")}
          className="p-3 bg-gray-700 text-white rounded-xl font-semibold hover:bg-gray-800 transition shadow transform hover:-translate-y-0.5"
        >
          My Profile
        </button>
      </div>
    </div>
  );
}