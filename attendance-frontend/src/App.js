import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import MarkAttendance from "./pages/MarkAttendance";
import MyHistory from "./pages/MyHistory";
import Profile from "./pages/Profile";
import ManagerDashboard from './pages/ManagerDashboard.jsx';
import AllEmployees from "./pages/AllEmployees";
import Reports from "./pages/Reports";
import TeamCalendar from "./pages/TeamCalendar";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Employee Pages */}
        <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
        <Route path="/employee/mark" element={<MarkAttendance />} />
        <Route path="/employee/history" element={<MyHistory />} />
        <Route path="/employee/profile" element={<Profile />} />

        {/* Manager Pages */}
        <Route path="/manager/dashboard" element={<ManagerDashboard />} />
        <Route path="/manager/all" element={<AllEmployees />} />
        <Route path="/manager/calendar" element={<TeamCalendar />} />
        <Route path="/manager/reports" element={<Reports />} />
      </Routes>
    </BrowserRouter>
  );
}
