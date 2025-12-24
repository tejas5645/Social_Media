import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import axiosInstance from "../axiosInstance";

function Register() {
  const [formData, setFormData] = useState({
    Username: "",
    Email: "",
    Password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post("/register", formData);
      console.log("Registration success:", response.data);
      alert("Registration successful!");
      navigate("/login");
    } catch (error) {
      console.error("Registration failed:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center text-neutral-200 px-4">
      <div className="w-full max-w-md bg-neutral-900/70 border border-neutral-800 rounded-2xl p-8 shadow-lg backdrop-blur-xl">
        <h2 className="text-3xl font-bold text-center mb-8 text-white">Create Account</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username */}
          <div>
            <label className="block mb-2 text-sm font-medium text-neutral-400">Username</label>
            <input
              type="text"
              name="Username"
              required
              value={formData.Username}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white focus:border-blue-500 outline-none transition"
              placeholder="Enter username"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-neutral-400">Email</label>
            <input
              type="email"
              name="Email"
              required
              value={formData.Email}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white focus:border-blue-500 outline-none transition"
              placeholder="Enter your email"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-medium text-neutral-400">Password</label>
            <input
              type="password"
              name="Password"
              required
              value={formData.Password}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white focus:border-blue-500 outline-none transition"
              placeholder="Enter password"
            />
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
          >
            Register
          </button>

          {/* Back Button */}
          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full py-3 border border-neutral-700 hover:border-blue-500 text-neutral-300 rounded-lg transition"
          >
            Back
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
