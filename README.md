# Employee Attendance System

A full-stack application for managing employee attendance with two user roles:
**Employee** (mark attendance) and **Manager** (view & manage attendance).

---

## 🚀 Tech Stack

### **Frontend**
- React  
- Tailwind CSS  
- Zustand / Redux Toolkit  

### **Backend**
- Node.js  
- Express  
- MongoDB + Mongoose  
- JWT Authentication  

---

## 📌 Features

### 👩‍💻 **Employee**
- Register & Login  
- Check-In & Check-Out  
- View my attendance history  
- Monthly summary  
- Dashboard with daily/monthly stats  

### 👨‍💼 **Manager**
- Login  
- View all employees attendance  
- Filter by employee/date/status  
- Team summary  
- Export attendance report (CSV)  
- Dashboard with charts and insights  

---


## ⚙️ Install & Setup

### ✅ **1. Clone the Repository**
git clone <your-repo-link>
cd Employee-attendance



## 🖥️ Backend Setup

### Install dependencies
cd attendance-backend
npm install

### Start backend server
npm run dev

Backend runs at:  
👉 **http://localhost:5000**


## 🖥️ Frontend Setup

### Install dependencies
cd attendence-frontend
npm install

### Start frontend
npm start


Frontend runs at:  
👉 **http://localhost:3000**

---

## 🌐 Environment Variables

### **Backend (.env.example)**

PORT=5000
MONGO_URI=mongodb://localhost:27017/attendance
JWT_SECRET=your_jwt_secret

markdown
Copy code

### **Frontend (.env.example)**

REACT_APP_API_URL=http://localhost:5000


---

## 📡 API Endpoints (Summary)

### 🔐 Auth
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me`

### 👩‍💻 Employee Attendance
- POST `/api/attendance/checkin`
- POST `/api/attendance/checkout`
- GET `/api/attendance/my-history`
- GET `/api/attendance/my-summary`
- GET `/api/attendance/today`

### 👨‍💼 Manager Attendance
- GET `/api/attendance/all`
- GET `/api/attendance/employee/:id`
- GET `/api/attendance/summary`
- GET `/api/attendance/export`
- GET `/api/attendance/today-status`

---

## 🌱 Seed Data

### Sample Users
Manager:
email: manager@example.com
password: manager123

Employee:
email: employee1@example.com
password: employee123



### Sample Attendance
- Includes check-in, check-out & total hours  
- Auto-generated for demo purposes  

---


## 🧑‍💻 Author

**Sowmya R**  
B.E CSE — Agni College of Technology  
📞 **9442268230**  
📧 **sowmya81104@gmail.com**

---

## ⭐ Acknowledgment

This project is developed for the **Employee Attendance System Assessment Task**.

---
