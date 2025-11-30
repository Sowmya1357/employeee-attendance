import { useState } from "react";
// Import useNavigate and useAuthStore to restore functionality removed during the aesthetic prompt
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore"; 

export default function Login() {
  const nav = useNavigate();
  const { login } = useAuthStore(); // Use the actual login function from the store

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
        // 1. EXECUTE ACTUAL LOGIN FUNCTIONALITY
        const res = await login(email, password);
        
        // 2. REDIRECT BASED ON ROLE (FUNCTIONALITY RESTORED)
        if (res.user.role === "employee") {
            nav("/employee/dashboard");
        } else {
            nav("/manager/dashboard");
        }
    } catch (err) {
        // 3. HANDLE ERRORS GRACEFULLY (FUNCTIONALITY RESTORED)
        setError(err.response?.data?.message || "Login failed. Check credentials and server.");
        console.error("Login Error:", err);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 p-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl w-full">
        
        {/* Login Form */}
        <div className="flex justify-center items-center">
          <form
            onSubmit={handleLogin} // Use the actual submit handler
            className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md space-y-6 border border-emerald-100"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Welcome Back
              </h2>
              <p className="text-gray-500 mt-2">Sign in to your attendance system</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  className="border-2 border-gray-200 p-3 w-full rounded-xl focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all outline-none"
                  placeholder="Enter your email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required // Added required attribute
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  className="border-2 border-gray-200 p-3 w-full rounded-xl focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all outline-none"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required // Added required attribute
                />
              </div>
            </div>
            
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded-lg">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            <button 
              type="submit" // Set type="submit" for form submission
              className="p-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white w-full rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Sign In
            </button>
            
            <p className="text-sm text-center text-gray-600">
              Don't have an account? 
              <span 
                className="font-semibold cursor-pointer text-emerald-600 hover:text-emerald-700 ml-1 transition-colors"
                onClick={() => nav("/register")} // RESTORED FUNCTIONALITY: Link to /register
              >
                Register Now
              </span>
            </p>
          </form>
        </div>

        {/* Guide Panel (Aesthetic is preserved) */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-2xl shadow-xl border-l-4 border-emerald-500 hidden lg:block">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-emerald-800 mb-2">Application Guide</h3>
            <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded"></div>
          </div>
          
          <p className="text-gray-700 mb-6 leading-relaxed">
            Track daily attendance effortlessly and access comprehensive reports for better workforce management.
          </p>

          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                <span className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white text-sm mr-2">1</span>
                User Roles
              </h4>
              <div className="ml-10 space-y-3">
                <div className="bg-white p-3 rounded-lg shadow-sm border border-emerald-100">
                  <span className="font-medium text-emerald-600">Employee:</span>
                  <p className="text-sm text-gray-600 mt-1">Check In/Out and view personal history</p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm border border-teal-100">
                  <span className="font-medium text-teal-600">Manager:</span>
                  <p className="text-sm text-gray-600 mt-1">View team stats and export CSV reports</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                <span className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center text-white text-sm mr-2">2</span>
                Test Credentials
              </h4>
              <div className="ml-10 bg-gray-800 p-4 rounded-lg text-sm font-mono space-y-2 shadow-lg">
                <p className="text-emerald-400">
                  <span className="text-gray-400">Manager:</span> manager@example.com
                </p>
                <p className="text-gray-500">Password: manager123</p>
                <div className="border-t border-gray-700 my-2"></div>
                <p className="text-teal-400">
                  <span className="text-gray-400">Employee:</span> employee1@example.com
                </p>
                <p className="text-gray-500">Password: employee123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}