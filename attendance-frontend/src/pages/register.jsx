import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();
  const { register } = useAuthStore();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
    employeeId: "",
    department: "",
  });

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await register(form);
      alert("Registered successfully");
      nav("/");
    } catch (err) {
      alert("Registration failed");
      console.log(err);
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-primary-green-100">
      <form
        onSubmit={handleRegister}
        className="bg-white p-6 rounded shadow w-96 space-y-4"
      >
        <h2 className="text-2xl font-bold text-center mb-2">Register</h2>

        <input
          name="name"
          placeholder="Full Name"
          className="border p-2 w-full"
          value={form.name}
          onChange={update}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="border p-2 w-full"
          value={form.email}
          onChange={update}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="border p-2 w-full"
          value={form.password}
          onChange={update}
          required
        />

        <select
          name="role"
          className="border p-2 w-full"
          value={form.role}
          onChange={update}
        >
          <option value="employee">Employee</option>
          <option value="manager">Manager</option>
        </select>

        <input
          name="employeeId"
          placeholder="Employee ID (ex: EMP001)"
          className="border p-2 w-full"
          value={form.employeeId}
          onChange={update}
          required
        />

        <input
          name="department"
          placeholder="Department"
          className="border p-2 w-full"
          value={form.department}
          onChange={update}
          required
        />

        <button className="p-2 bg-green-600 text-white w-full rounded">
          Register
        </button>

        <p
          className="text-sm text-center cursor-pointer text-blue-600"
          onClick={() => nav("/")}
        >
          Already have an account? Login
        </p>
      </form>
    </div>
  );
}