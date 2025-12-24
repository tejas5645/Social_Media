import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../axiosInstance";
import Layout from "../Layout";

function ChangePassword() {
  const navigate = useNavigate();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!oldPassword || !newPassword || !confirmPassword) {
      alert("Please fill in all fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      alert("New passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      const res = await axiosInstance.put("/users/changePassword", {
        oldPassword,
        newPassword,
      });

      alert(res.data.message || "Password changed successfully!");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error("Error changing password:", error);
      alert(
        error.response?.data?.message ||
          "Failed to change password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-black text-white flex justify-center items-center">
        <div className="bg-neutral-950 p-8 rounded-2xl border border-neutral-800 w-[90%] max-w-md shadow-lg">
          <h2 className="text-3xl font-bold text-blue-400 mb-6 text-center">
            🔑 Change Password
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-sm text-neutral-400">Old Password</label>
              <input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="mt-1 w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 text-neutral-200 focus:outline-none focus:border-blue-500"
                placeholder="Enter old password"
              />
            </div>

            <div>
              <label className="text-sm text-neutral-400">New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="mt-1 w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 text-neutral-200 focus:outline-none focus:border-blue-500"
                placeholder="Enter new password"
              />
            </div>

            <div>
              <label className="text-sm text-neutral-400">
                Confirm New Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1 w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 text-neutral-200 focus:outline-none focus:border-blue-500"
                placeholder="Confirm new password"
              />
            </div>

            {/* 🔗 Forgot Password Link */}
            <p
              className="text-blue-400 text-sm cursor-pointer hover:underline text-right"
              onClick={() => navigate("/forgot-password")}
            >
              Forgot Password?
            </p>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 bg-blue-600 hover:bg-blue-700 w-full py-2 rounded-lg text-white font-semibold transition"
            >
              {loading ? "Changing..." : "Change Password"}
            </button>

            <button
              type="button"
              onClick={() => window.history.back()}
              className="mt-3 text-neutral-400 hover:text-blue-400 text-sm text-center"
            >
              ← Back
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default ChangePassword;
