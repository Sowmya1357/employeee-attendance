import { useEffect, useState } from "react";
import api from "../api/api";
import dayjs from "dayjs"; // Assuming you have dayjs installed for date formatting

export default function MarkAttendance() {
  const [today, setToday] = useState(null);

  const loadToday = async () => {
    try {
      // NOTE: This endpoint (GET /attendance/today) must be implemented on the backend 
      // to return an object like { checkedIn: boolean, checkInTime: string, checkOutTime: string }
      const res = await api.get("/api/attendance/today"); 
      setToday(res.data);
    } catch (err) {
      console.error("Error loading today's attendance:", err);
      // Fallback for when the endpoint might not exist or fail to load data
      setToday({ checkedIn: false, checkInTime: null, checkOutTime: null });
    }
  };

  const handleCheckIn = async () => {
    try {
      // Endpoint: POST /api/attendance/checkin
      const res = await api.post("/attendance/checkin");
      alert(res.data?.message || "Check In successful!");
      loadToday();
    } catch (err) {
      console.error("Check-In Error:", err);
      if (err.response && err.response.status === 400) {
          alert(err.response.data.message || "You are already checked in for today.");
      } else {
          alert("Check-In failed due to a server error.");
      }
    }
  };

  const handleCheckOut = async () => {
    try {
      // Endpoint: POST /api/attendance/checkout
      const res = await api.post("/attendance/checkout");
      alert(res.data?.message || "Check Out successful!");
      loadToday();
    } catch (err) {
      console.error("Check-Out Error:", err);
      if (err.response && err.response.status === 400) {
          alert(err.response.data.message || "You must check in before checking out.");
      } else {
          alert("Check-Out failed due to a server error.");
      }
    }
  };

  useEffect(() => {
    loadToday();
  }, []);

  if (!today)
    return (
      <div className="p-6 text-xl font-semibold text-center">Loading…</div>
    );
    
  // Determine color for the main Status display
  const statusColor = today.checkedIn ? "text-emerald-600" : "text-red-600";
  const statusText = today.checkedIn ? 
                     (today.checkOutTime ? "Checked Out" : "Checked In") : 
                     "Not Checked In";


  return (
    <div className="p-6 space-y-8">

      <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
        Mark Attendance
      </h1>

      <div className="bg-white p-6 rounded-2xl shadow-xl w-full md:w-1/2 border border-emerald-100">

        <h2 className="text-xl mb-4 font-bold text-gray-700">Today's Status</h2>

        <p className={`text-3xl font-extrabold mb-5 ${statusColor}`}>
          {statusText}
        </p>

        {/* BUTTONS with Gradient and Animation Aesthetic */}
        {!today.checkedIn ? (
          <button
            onClick={handleCheckIn}
            className="p-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white w-full rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg transform hover:-translate-y-0.5"
          >
            Check In
          </button>
        ) : (
          <button
            onClick={handleCheckOut}
            className={`p-3 text-white w-full rounded-xl font-semibold transition-all shadow-lg transform hover:-translate-y-0.5 ${today.checkOutTime ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'}`}
            disabled={!!today.checkOutTime}
          >
            {today.checkOutTime ? "Already Checked Out" : "Check Out"}
          </button>
        )}

        {/* Additional Info */}
        <div className="mt-6 border-t pt-4 text-gray-700 space-y-2">
          <p>
            <b>Check-In: </b>
            {today.checkInTime ? dayjs(today.checkInTime).format('h:mm:ss A') : "-"}
          </p>
          <p>
            <b>Check-Out: </b>
            {today.checkOutTime ? dayjs(today.checkOutTime).format('h:mm:ss A') : "-"}
          </p>
        </div>

      </div>
    </div>
  );
}