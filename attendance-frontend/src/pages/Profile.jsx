import { useEffect, useState } from "react";
import api from "../api/api";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs"; // Assuming dayjs is installed

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const { logout, user } = useAuthStore(); 
  const nav = useNavigate();

  // If the user object is not in the store, fetch the complete profile from the backend
  const loadProfile = async () => {
    try {
      // Endpoint: GET /api/auth/me 
      const res = await api.get("/auth/me");
      setProfile(res.data);
    } catch (err) {
      console.error("Failed to load profile data:", err);
      // If the API fails, log out the user (likely token expired)
      logout(); 
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  if (!profile) return <div className="p-6 text-xl font-semibold text-center">Loading Profile...</div>;

  return (
    <div className="p-6 space-y-8">
      {/* Title with Gradient */}
      <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
        My Profile
      </h1>

      {/* Profile Card (Applied aesthetic container) */}
      <div className="bg-white p-6 rounded-2xl shadow-xl border border-emerald-100 w-full md:w-1/2 space-y-4">
        
        {/* User Name and Role */}
        <div className="pb-3 border-b border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800">{profile.name}</h2>
            <p className="text-sm text-gray-500">
                Role: <span className="capitalize font-semibold text-emerald-600">{profile.role}</span>
            </p>
        </div>

        {/* Details */}
        <p className="text-gray-700"><b>Employee ID:</b> {profile.employeeId}</p>
        <p className="text-gray-700"><b>Email:</b> {profile.email}</p>
        <p className="text-gray-700"><b>Department:</b> {profile.department || "N/A"}</p>
        <p className="text-gray-700">
            <b>Joined:</b> {dayjs(profile.createdAt).format('MMM D, YYYY')}
        </p>
        
        {/* Logout Button (Enhanced with animation) */}
        <button
          onClick={logout}
          className="mt-6 p-3 bg-red-600 text-white rounded-xl w-full font-semibold hover:bg-red-700 transition-all shadow-lg transform hover:-translate-y-0.5"
        >
          Logout
        </button>
      </div>

      {/* Back Button (Enhanced with animation) */}
      <button
        onClick={() => nav(-1)} // Go back to previous page
        className="p-3 bg-gray-500 text-white rounded-xl font-semibold hover:bg-gray-600 transition-all shadow transform hover:-translate-y-0.5"
      >
        ← Back to Dashboard
      </button>
    </div>
  );
}