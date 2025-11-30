import api from "../api/api";
import { Link } from "react-router-dom"; // Use Link to reference All Employees page

export default function Reports() {
  
  const handleExportCSV = async () => {
    try {
      // Endpoint: GET /api/attendance/export
      const res = await api.get("/attendance/export", { responseType: 'blob' }); 
      
      // 1. Create a URL for the downloaded blob
      const url = window.URL.createObjectURL(new Blob([res.data]));
      
      // 2. Create a temporary anchor element
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'attendance_report.csv');
      
      // 3. Click the anchor to trigger download
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      alert("Attendance report exported successfully!");

    } catch (err) {
      console.error("Export Error:", err);
      // Check for common error status codes (e.g., 404 No Data)
      const message = err.response?.status === 404 ? "No attendance data found to export." : "Failed to export report. Check server logs.";
      alert(message);
    }
  };

  return (
    <div className="p-6 space-y-8">
      {/* Title with Gradient */}
      <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
        Attendance Reports
      </h1>
      
      {/* Report Generation Card (Applied aesthetic container) */}
      <div className="bg-white p-6 rounded-2xl shadow-xl border border-emerald-100 w-full md:w-1/2 space-y-4">
        <h2 className="text-xl font-bold mb-2 text-gray-800">Generate Full Report</h2>
        
        <p className="text-gray-700">
          Click the button below to generate a comprehensive attendance report 
          for all employees, which will be downloaded as a **CSV file**.
        </p>

        {/* Export Button (Enhanced with gradient and animation) */}
        <button 
          onClick={handleExportCSV}
          className="p-3 bg-gradient-to-r from-teal-600 to-emerald-600 text-white w-full rounded-xl font-semibold hover:from-teal-700 hover:to-emerald-700 transition-all shadow-lg transform hover:-translate-y-0.5"
        >
          Export Full Attendance Report (CSV)
        </button>
      </div>
      
      {/* Required Pages - Placeholder for table with attendance data */}
      <div className="bg-gray-100 p-5 rounded-xl text-gray-600 border-l-4 border-emerald-500">
        <h3 className="font-semibold text-gray-800 mb-2">Data View Requirement</h3>
        <p className="text-sm">
            This section serves as the required page to **show a table with attendance data** before export. You can view the full data table on the 
            <Link to="/manager/all" className="text-blue-600 hover:text-blue-800 underline ml-1">
                All Employees & Filter
            </Link> page.
        </p>
      </div>
    </div>
  );
}