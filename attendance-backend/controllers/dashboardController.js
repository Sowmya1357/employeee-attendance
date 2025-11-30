// backend/controllers/dashboardController.js
import User from "../models/User.js";
import Attendance from "../models/Attendance.js";

// Helper to get YYYY-MM-DD string (UTC)
const getTodayDateString = () => new Date().toISOString().split("T")[0];

// GET /api/dashboard/employee
export const employeeDashboard = async (req, res) => {
  try {
    const userId = req.user._id;
    const todayDate = getTodayDateString();
    
    // Find Today's status
    const todayRecord = await Attendance.findOne({ userId, date: todayDate });
    const todayStatus = todayRecord ? (todayRecord.checkOutTime ? "Checked Out" : "Checked In") : "Not Checked In";

    // Get current month's start date (ISO)
    const d = new Date();
    const startOfMonth = new Date(d.getFullYear(), d.getMonth(), 1).toISOString();

    // Find all records checked in this month
    const records = await Attendance.find({ 
        userId, 
        checkInTime: { $gte: startOfMonth }
    });

    // Monthly Counts
    const present = records.filter((r) => r.status === "present").length;
    const absent = records.filter((r) => r.status === "absent").length;
    const late = records.filter((r) => r.status === "late").length;

    // Total Hours Worked This Month
    const totalHours = records.reduce((sum, r) => sum + (r.totalHours || 0), 0).toFixed(2);
    
    // Recent attendance (last 7 days)
    const recent = await Attendance.find({ userId }).sort({ date: -1 }).limit(7);

    res.json({
      todayStatus,
      present,
      absent,
      late,
      totalHours,
      recent: recent.reverse()
    });
  } catch (err) {
    console.error("Employee dashboard error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/dashboard/manager
export const managerDashboard = async (req, res) => {
  try {
    const employeesCount = await User.countDocuments({ role: "employee" });
    const todayDate = getTodayDateString();
    
    // Get all employee user IDs and meta
    const allEmployees = await User.find({ role: "employee" }).select('_id name employeeId department'); 

    // Get today's attendance records
    const todayRecords = await Attendance.find({ date: todayDate }).populate("userId", "name employeeId department");

    // Calculate stats
    const presentToday = todayRecords.length;
    const lateToday = todayRecords.filter(r => r.status === 'late').length;

    // Find Absent Employees (IDs not found in todayRecords)
    const presentUserIds = todayRecords.map(r => r.userId._id.toString());
    const absentEmployees = allEmployees.filter(user => !presentUserIds.includes(user._id.toString()));
    const absentToday = absentEmployees.length;

    res.json({
      totalEmployees: employeesCount,
      presentToday,
      absentToday,
      lateToday,
      absentList: absentEmployees
      // Charts omitted for backend (frontend can compute)
    });
  } catch (err) {
    console.error("Manager dashboard error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET /api/dashboard/department-attendance
 * Returns an array of { department, total, present, presentPercentage }
 * - Includes departments found on employee users (empty/undefined department grouped as "Unknown")
 */
export const getDepartmentAttendance = async (req, res) => {
  try {
    const todayDate = getTodayDateString();

    // Fetch employees and their departments
    const employees = await User.find({ role: "employee" }).select("_id department");

    // Fetch attendance records for today
    const todaysAttendance = await Attendance.find({ date: todayDate }).select("userId status");

    const presentUserIdSet = new Set(todaysAttendance.map(a => a.userId.toString()));

    // Build dept stats
    const deptStats = {}; // { deptName: { total: n, present: m } }

    employees.forEach(emp => {
      const dept = emp.department ? emp.department : "Unknown";
      if (!deptStats[dept]) deptStats[dept] = { total: 0, present: 0 };
      deptStats[dept].total += 1;
      if (presentUserIdSet.has(emp._id.toString())) deptStats[dept].present += 1;
    });

    // Convert to array and compute percentage
    const result = Object.keys(deptStats).map(dept => {
      const { total, present } = deptStats[dept];
      const presentPercentage = total === 0 ? 0 : Math.round((present / total) * 100);
      return { department: dept, total, present, presentPercentage };
    }).sort((a, b) => b.total - a.total); // sort by size (optional)

    res.json(result);
  } catch (err) {
    console.error("Department attendance error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
