import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Attendance from '../models/Attendance.js';

dotenv.config();

// Connect to DB 
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Seed Connection Successful');
  } catch (error) {
    console.error('MongoDB connection error during seeding:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();
    
    // Clear existing data 
    await User.deleteMany();
    await Attendance.deleteMany();
    console.log('Existing data cleared.');

    // --- Common Passwords ---
    const managerPassword = await bcrypt.hash('manager123', 10);
    const employeePassword = await bcrypt.hash('employee123', 10);

    // --- 1. Create Manager ---
    const manager = await User.create({
      name: 'Alice Manager',
      employeeId: 'MGR001',
      email: 'manager@example.com',
      password: managerPassword,
      role: 'manager',
      department: 'HR'
    });
    console.log(`Created User: ${manager.name}`);
    
    // --- 2. Create Employees (Total 19 Employees) ---
    const departments = ['Tech', 'Marketing', 'Sales', 'Finance', 'Operations'];
    const createdEmployees = [];

    // Create 19 employees (i=1 to 19)
    for (let i = 1; i <= 19; i++) {
        const employeeId = `EMP${String(i).padStart(3, '0')}`;
        const department = departments[i % departments.length]; // Cycle departments
        const name = `Employee ${i}`;
        const email = `employee${i}@example.com`;

        const newEmployee = await User.create({
            name,
            employeeId,
            email,
            password: employeePassword,
            role: 'employee',
            department
        });
        createdEmployees.push(newEmployee);
        if (i <= 5 || i === 19) { // Log first few and last one
            console.log(`Created User: ${newEmployee.name} (${newEmployee.employeeId})`);
        }
    }
    
    // --- 3. Create Sample Attendance Records for Demo ---
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const todayDateStr = today.toISOString().split("T")[0];
    const yesterdayDateStr = yesterday.toISOString().split("T")[0];


    // EMP001: Late Check-in Today (Still checked in)
    const emp001 = createdEmployees[0];
    await Attendance.create({
        userId: emp001._id,
        date: todayDateStr,
        checkInTime: new Date(today.setHours(9, 30, 0, 0)).toISOString(), // 9:30 AM (Late)
        status: 'late', 
        totalHours: 0
    });
    console.log(`Created Attendance: ${emp001.employeeId} - Late Checkin Today`);

    // EMP002: Present Yesterday (Full Day)
    const emp002 = createdEmployees[1];
    await Attendance.create({
        userId: emp002._id,
        date: yesterdayDateStr,
        checkInTime: new Date(yesterday.setHours(9, 0, 0, 0)).toISOString(), // 9:00 AM
        checkOutTime: new Date(yesterday.setHours(17, 0, 0, 0)).toISOString(), // 5:00 PM
        status: 'present',
        totalHours: 8.00
    });
    console.log(`Created Attendance: ${emp002.employeeId} - Present Yesterday`);

    // EMP003: Half Day Yesterday (Short Shift)
    const emp003 = createdEmployees[2];
    await Attendance.create({
        userId: emp003._id,
        date: yesterdayDateStr,
        checkInTime: new Date(yesterday.setHours(10, 0, 0, 0)).toISOString(), 
        checkOutTime: new Date(yesterday.setHours(13, 0, 0, 0)).toISOString(), // 3 hours
        status: 'half-day',
        totalHours: 3.00
    });
    console.log(`Created Attendance: ${emp003.employeeId} - Half Day Yesterday`);
    
    // Total Employees: 1 (Manager) + 19 (Employees) = 20 Users.
    // Absent Today: 18 employees have no record today.

    console.log('Seed Data insertion complete!');
    mongoose.connection.close();
    
  } catch (error) {
    console.error('Error during seeding:', error);
    mongoose.connection.close();
    process.exit(1);
  }
};

seedData();