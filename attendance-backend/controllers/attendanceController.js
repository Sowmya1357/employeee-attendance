import Attendance from "../models/Attendance.js";
import User from "../models/User.js";
import { createObjectCsvWriter } from 'csv-writer';
import fs from 'fs';

// Helper to get date string in YYYY-MM-DD (UTC)
const getTodayDateString = () => new Date().toISOString().split("T")[0];

// POST /api/attendance/checkin [cite: 55, 56]
export const checkIn = async (req, res) => {
  const date = getTodayDateString();

  const exists = await Attendance.findOne({ userId: req.user._id, date });
  if (exists) return res.status(400).json({ message: "Already checked in" });

  const now = new Date();
  const checkInTime = now.toISOString();

  // Define Standard Start Time for Late check (e.g., 9:00 AM)
  const standardStartTime = new Date(now);
  standardStartTime.setHours(9, 0, 0, 0); 
  
  let status = "present";

  // Check for Late arrival: if current time is after 9:00 AM
  if (now > standardStartTime) {
      status = "late";
  }

  const record = await Attendance.create({
    userId: req.user._id,
    date,
    checkInTime,
    status
  });

  res.status(201).json({ message: `Check In recorded at ${now.toLocaleTimeString()}`, record });
};

// POST /api/attendance/checkout [cite: 57]
export const checkOut = async (req, res) => {
  const date = getTodayDateString();

  const record = await Attendance.findOne({ userId: req.user._id, date });
  if (!record) return res.status(400).json({ message: "Not checked in yet" });
  if (record.checkOutTime) return res.status(400).json({ message: "Already checked out" });

  record.checkOutTime = new Date().toISOString();
  
  // Safely calculate totalHours only if checkInTime exists
  if (record.checkInTime) {
    record.totalHours =
      (new Date(record.checkOutTime) - new Date(record.checkInTime)) /
      (1000 * 60 * 60); // Result in hours
  } else {
    record.totalHours = 0; 
  }
  
  // Basic Half-Day check (e.g., worked less than 4 hours) - You can adjust this threshold
  if (record.totalHours && record.totalHours < 4) {
      record.status = "half-day"; 
  } else if (record.status === 'late' && record.totalHours && record.totalHours > 7) {
      // If late but worked full hours, keep status as late
  } else {
      record.status = "present";
  }


  await record.save();
  res.json({ message: `Check Out recorded. Total hours: ${record.totalHours.toFixed(2)}`, record });
};

// GET /api/attendance/my-history [cite: 57]
export const myHistory = async (req, res) => {
  const records = await Attendance.find({ userId: req.user._id }).sort({ date: -1 });
  res.json(records);
};

// GET /api/attendance/my-summary [cite: 59]
export const mySummary = async (req, res) => {
  const records = await Attendance.find({ userId: req.user._id });

  // Note: Absent days need to be calculated based on calendar days, not just records
  // For MVP, we count only existing records statuses.
  const present = records.filter((r) => r.status === "present").length;
  const late = records.filter((r) => r.status === "late").length;
  const halfDay = records.filter((r) => r.status === "half-day").length;


  res.json({ present, late, halfDay });
};

// GET /api/attendance/all (Manager Filtered View) [cite: 62]
export const allEmployees = async (req, res) => {
    const { employeeId, date, status } = req.query; // Filters: employee, date, status [cite: 20]
    const filter = {};

    if (status) {
        filter.status = status;
    }

    if (date) {
        filter.date = date; 
    }

    if (employeeId) {
        const user = await User.findOne({ employeeId });
        if (user) {
            filter.userId = user._id;
        } else {
            return res.status(404).json({ message: "Employee not found." });
        }
    }

    try {
        const data = await Attendance.find(filter).populate("userId", "name employeeId department").sort({ date: -1 });
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /api/attendance/export (Manager CSV Report) [cite: 62]
export const exportCSV = async (req, res) => {
    try {
        const attendanceData = await Attendance.find().populate('userId', 'name employeeId department');

        if (attendanceData.length === 0) {
            return res.status(404).json({ message: "No attendance data found to export." });
        }

        const csvWriter = createObjectCsvWriter({
            path: 'attendance_report.csv', 
            header: [
                { id: 'employeeId', title: 'Employee ID' },
                { id: 'name', title: 'Name' },
                { id: 'date', title: 'Date' },
                { id: 'checkInTime', title: 'Check In' },
                { id: 'checkOutTime', title: 'Check Out' },
                { id: 'status', title: 'Status' },
                { id: 'totalHours', title: 'Total Hours' },
                { id: 'department', title: 'Department' },
            ]
        });

        const records = attendanceData.map(record => ({
            employeeId: record.userId ? record.userId.employeeId : 'N/A',
            name: record.userId ? record.userId.name : 'N/A',
            date: new Date(record.date).toLocaleDateString(),
            checkInTime: record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString() : 'N/A',
            checkOutTime: record.checkOutTime ? new Date(record.checkOutTime).toLocaleTimeString() : 'N/A',
            status: record.status,
            totalHours: record.totalHours ? record.totalHours.toFixed(2) : '0.00',
            department: record.userId ? record.userId.department : 'N/A',
        }));

        await csvWriter.writeRecords(records);

        res.download('attendance_report.csv', 'attendance_report.csv', (err) => {
            if (err) {
                console.error("CSV Download Error:", err);
                try { fs.unlinkSync('attendance_report.csv'); } catch(e) {} 
                return res.status(500).json({ message: "Error exporting report" });
            }
            fs.unlinkSync('attendance_report.csv');
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};