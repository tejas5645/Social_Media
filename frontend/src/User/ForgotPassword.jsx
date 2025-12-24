import { useState } from "react";
import axiosInstance from "../axiosInstance";
import Layout from "../Layout";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email.");
      return;
    }

    try {
      setLoading(true);

      const res = await axiosInstance.post("/users/forgotPassword", {
        email,
      });

      alert(res.data.message || "Password reset link sent!");
      setEmail("");
    } catch (error) {
      console.error("Forgot password error:", error);
      alert(
        error.response?.data?.message ||
          "Failed to send reset link. Try again."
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
            🔐 Forgot Password
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-sm text-neutral-400">Email</label>
              <input
                type="email"
                value={email}
                placeholder="Enter your registered email"
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full bg-neutral-900 border border-neutral-700 
                rounded-lg px-4 py-2 text-neutral-200 focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-3 bg-blue-600 hover:bg-blue-700 w-full py-2 rounded-lg text-white font-semibold transition"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

            <button
              type="button"
              onClick={() => window.history.back()}
              className="mt-3 text-neutral-400 hover:text-blue-400 text-sm text-center"
            >
              ← Back to Login
            </button>
          </form>

        </div>
      </div>
    </Layout>
  );
}

export default ForgotPassword;
