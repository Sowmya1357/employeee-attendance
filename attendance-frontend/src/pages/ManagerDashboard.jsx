import { useEffect, useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

// Helper component for the stat boxes (Defined here for clarity)
const StatBox = ({ title, value, bg, valueColorClass = "bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent" }) => (
    // Applied aesthetic: shadow-xl, rounded-2xl, and white background for card look
    <div className={`bg-white p-5 shadow-xl rounded-2xl border border-emerald-100`}>
        <h3 className="text-lg font-semibold mb-1 text-gray-700">{title}</h3>
        <p className={`text-3xl font-extrabold ${valueColorClass}`}>{value}</p>
    </div>
);

export default function ManagerDashboard() {
  const [data, setData] = useState(null); 
  const [deptData, setDeptData] = useState(null); 
  const nav = useNavigate();

  const loadData = async () => {
    try {
      const res = await api.get("/dashboard/manager");
      setData(res.data);
      
      const deptRes = await api.get("/dashboard/department-attendance");
      setDeptData(deptRes.data);
      
    } catch (err) {
      console.error("Error loading manager dashboard data. Check backend:", err);
      // The alert message should remain clear and technical
      alert("Error loading manager dashboard. Please check server.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (!data || !deptData)
    return (
      <div className="p-6 text-center text-xl font-semibold">Loading…</div>
    );
    
  // --- Style Classes for Consistency ---
  const buttonBaseClass = "p-3 rounded-xl font-semibold text-white transition-all shadow-lg transform hover:-translate-y-0.5";
  const statValueClass = "bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-600";
  const statBgWhiteClass = "bg-white shadow-xl rounded-2xl border border-emerald-100";


  return (
    <div className="p-6 space-y-8">
      {/* Title */}
      <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
        Manager Dashboard
      </h1>

      {/* Main Stats (Total, Present, Absent, Late) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Changed bg-blue-200, etc., to use the StatBox white/shadow aesthetic */}
        <StatBox title="Total Employees" value={data.totalEmployees} valueColorClass={statValueClass} />
        <StatBox title="Present Today" value={data.presentToday} valueColorClass="text-green-600" />
        <StatBox title="Absent Today" value={data.absentToday} valueColorClass="text-red-600" />
        <StatBox title="Late Arrivals Today" value={data.lateToday} valueColorClass="text-yellow-600" />
      </div>

      {/* List of Absent Employees Today */}
      <div className={`${statBgWhiteClass} p-5 w-full md:w-1/2`}>
        <h3 className="text-xl font-semibold mb-3 text-gray-800">List of Absent Employees Today</h3>
        {data.absentList && data.absentList.length === 0 ? (
          <p className="text-emerald-600 font-medium">All employees accounted for!</p>
        ) : (
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            {data.absentList && data.absentList.map((emp) => (
              <li key={emp.employeeId}>
                <span className="font-medium">{emp.name}</span> ({emp.employeeId}) - {emp.department}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Department-wise Attendance Table (Chart Data) */}
      <div className={`${statBgWhiteClass} p-5`}>
        <h3 className="text-xl font-semibold mb-3 text-gray-800">Department-wise Attendance Today</h3>

        <table className="w-full">
          <thead>
            {/* Table Header using light emerald background */}
            <tr className="bg-emerald-50 text-left text-gray-700">
              <th className="p-3 border-b-2 border-emerald-100 rounded-tl-xl">Department</th>
              <th className="p-3 border-b-2 border-emerald-100">Total</th>
              <th className="p-3 border-b-2 border-emerald-100 rounded-tr-xl">Present (%)</th>
            </tr>
          </thead>
          <tbody>
            {deptData.map((item, idx) => (
              <tr key={idx} className="hover:bg-gray-50 transition-colors">
                <td className="p-3 border-b text-gray-700 font-medium">{item.department}</td>
                <td className="p-3 border-b text-gray-700">{item.total}</td>
                <td className="p-3 border-b text-emerald-600 font-semibold">{item.presentPercentage}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick Access Navigation - Aesthetic applied to buttons */}
      <div className="bg-white p-5 rounded-2xl shadow-xl border-l-4 border-emerald-500">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Manager Navigation Tools</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Dashboard Button */}
            <button disabled className={`${buttonBaseClass} bg-blue-400 opacity-70`}>
                Dashboard
            </button>
            
            {/* All Employees & Filter - Blue Accent */}
            <button
              onClick={() => nav("/manager/all")}
              className={`${buttonBaseClass} bg-blue-600 hover:bg-blue-700`}
            >
                All Employees & Filter
            </button>
            
            {/* Team Calendar View - Primary Green/Teal Gradient */}
            <button
              onClick={() => nav("/manager/calendar")}
              className={`${buttonBaseClass} bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600`}
            >
                Team Calendar View
            </button>
            
            {/* Export Reports (CSV) - Primary Green/Teal Gradient */}
            <button
              onClick={() => nav("/manager/reports")}
              className={`${buttonBaseClass} bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700`}
            >
                Export Reports (CSV)
            </button>
        </div>
      </div>
    </div>
  );
}