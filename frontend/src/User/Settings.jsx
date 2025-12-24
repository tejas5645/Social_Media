import { useNavigate } from "react-router-dom";
import Layout from "../Layout";
import { getCurrentUser } from "../authHelper";

function Settings() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully");
    navigate("/login");
  };

  return (
    <Layout>
      <div className="min-h-screen bg-black text-white flex justify-center items-center">
        <div className="bg-neutral-950 p-8 rounded-2xl border border-neutral-800 w-[90%] max-w-md shadow-lg">
          <h2 className="text-3xl font-bold text-blue-400 mb-6 text-center">
            ⚙️ Settings
          </h2>

          {/* 👤 User Info */}
          {user ? (
            <div className="mb-6 text-center text-neutral-400">
              <p className="text-sm mb-1">
                Logged in as{" "}
                <span className="text-blue-400 font-semibold">
                  {user.Username || user.email}
                </span>
              </p>
              <p className="text-xs text-neutral-500">
                User ID: {user.UserId}
              </p>
            </div>
          ) : (
            <p className="text-center text-red-400 mb-6">
              User not logged in
            </p>
          )}

          {/* ⚙️ Actions */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate("/update-profile")}
              className="bg-blue-600 hover:bg-blue-700 w-full py-2 rounded-lg transition font-semibold"
            >
              ✏️ Edit Profile
            </button>

            <button
              onClick={() => navigate("/change-password")}
              className="bg-green-600 hover:bg-green-700 w-full py-2 rounded-lg transition font-semibold"
            >
              🔑 Change Password
            </button>

            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 w-full py-2 rounded-lg transition font-semibold"
            >
              🚪 Logout
            </button>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="mt-6 text-neutral-400 hover:text-blue-400 text-sm"
          >
            ← Back
          </button>
        </div>
      </div>
    </Layout>
  );
}

export default Settings;
