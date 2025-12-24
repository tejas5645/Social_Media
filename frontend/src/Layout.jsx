import { useNavigate } from "react-router-dom";

function Layout({ children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 flex flex-col">

      {/* ✅ NAVBAR */}
      <header className="bg-neutral-900/80 backdrop-blur-md border-b border-neutral-800 px-8 py-4 flex justify-between items-center sticky top-0 z-10 shadow-lg">
        <h2
  className="text-2xl font-bold tracking-tight cursor-pointer text-white"
  onClick={() => navigate("/dashboard")}
>
  <span className="text-white">✖</span>
  <span className="text-blue-500">Blog</span>
</h2>


        <nav className="flex gap-3">
          <button
            onClick={() => navigate("/myprofile")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Profile
          </button>

          <button
            onClick={() => navigate("/topics")}
            className="px-4 py-2 border border-neutral-700 text-neutral-300 rounded-lg hover:border-blue-500 transition"
          >
            Topics
          </button>

          

          {/* <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Logout
          </button> */}

          <button
          onClick={() => navigate("/settings")}
          className="text-blue-400 hover:underline"
          >
            ⚙️ Settings
          </button>



        </nav>
      </header>

      {/* ✅ Page Content */}
      <main className="flex-1">{children}</main>

      {/* ✅ FOOTER */}
      <footer className="text-center py-6 bg-neutral-900 border-t border-neutral-800 text-neutral-500 text-sm">
        © {new Date().getFullYear()} xBlog — Built for Creators ✍️
      </footer>
    </div>
  );
}

export default Layout;
