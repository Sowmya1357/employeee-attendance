import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Layout({ children }) {
  const { user, logout } = useAuthStore();
  const nav = useNavigate();

  if (!user) {
    return <div className="p-6 text-xl text-center">Redirecting...</div>; 
  }
  
  const isManager = user.role === 'manager';

  const navItems = isManager ? [
    { name: 'Dashboard', path: '/manager/dashboard' },
    { name: 'All Employees', path: '/manager/all' },
    { name: 'Team Calendar', path: '/manager/calendar' },
    { name: 'Reports', path: '/manager/reports' },
  ] : [
    { name: 'Dashboard', path: '/employee/dashboard' },
    { name: 'Mark Attendance', path: '/employee/mark' },
    { name: 'History', path: '/employee/history' },
  ];

  return (
    // Apply the same gradient background as login.jsx
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50"> 
      
      {/* Header/Navbar - Use white background with subtle shadow */}
      <header className="bg-white shadow-xl">
        <div className="max-w-7xl mx-auto p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            {isManager ? "Manager Portal" : "Employee Portal"}
          </h1>
          
          <nav className="hidden md:flex space-x-4">
            {navItems.map(item => (
              <Link key={item.name} to={item.path} className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
             <span className="text-sm text-gray-700">
                Hi, <span className="font-semibold capitalize">{user.name}</span>
              </span>
            <button
              onClick={() => nav(`/${user.role}/profile`)}
              // Use the gradient color for the Profile/Logout button
              className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm rounded-xl font-medium shadow hover:shadow-lg transition-all"
            >
              Profile
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto py-6">{children}</main>
    </div>
  );
}