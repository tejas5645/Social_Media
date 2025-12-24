import { Routes, Route, useNavigate } from "react-router-dom";
import Login from "./Login/Login";
import Register from "./Login/Register";
import Dashboard from "./User/Dashboard";
import PostDetails from "./Posts/PostDetails";
import Topics from "./User/Topics";
import MyProfile from "./User/MyProfile";
import UserProfile from "./User/UserProfile";
import Settings from "./User/Settings";
import ChangePassword from "./User/ChangePassword";
import ForgotPassword from "./User/ForgotPassword";

/* ====== New Glass + Neon Home (static glow) ====== */
function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-neutral-950 text-neutral-200">
      {/* Static glow blobs (no animation) */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-20 -left-16 h-72 w-72 rounded-full blur-3xl bg-blue-600/20" />
        <div className="absolute top-1/3 -right-10 h-80 w-80 rounded-full blur-3xl bg-purple-500/15" />
        <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full blur-3xl bg-cyan-400/10" />
      </div>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-neutral-800/80 bg-neutral-900/60 backdrop-blur-md sticky top-0 z-10">
        <h1
          className="text-2xl font-bold cursor-pointer text-white select-none"
          onClick={() => navigate("/")}
        >
          <span className="align-middle text-white">✖</span>
          <span className="align-middle text-blue-500">Blog</span>
        </h1>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/register")}
            className="px-5 py-2 rounded-lg border border-neutral-700 text-neutral-200 hover:border-blue-500 transition"
          >
            Register
          </button>
        </div>
      </nav>

      {/* Hero */}
      <header className="mx-auto flex max-w-4xl flex-col items-center px-6 pt-20 pb-10 text-center">
        <div className="rounded-3xl border border-neutral-800/70 bg-neutral-900/50 backdrop-blur-xl shadow-[0_0_50px_rgba(59,130,246,0.15)] px-8 py-12 w-full">
          {/* Logo line */}
          <div className="mx-auto mb-6 inline-flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl border border-neutral-700 bg-neutral-900 text-white shadow-inner">
              ✖
            </div>
            <span className="text-lg font-semibold text-blue-400">xBlog</span>
          </div>

          <h2 className="mb-3 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Write. Read. Grow.
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-base text-neutral-400 md:text-lg">
            A place for thinkers &amp; creators ✦ Share your ideas, discover new voices, and build your audience.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={() => navigate("/login")}
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              Get Started
            </button>
            <button
              onClick={() => navigate("/topics")}
              className="w-full sm:w-auto px-6 py-3 rounded-lg border border-neutral-700 text-neutral-200 hover:border-blue-500 transition"
            >
              Explore Topics
            </button>
          </div>
        </div>

        {/* Small subtext */}
       
      </header>

      {/* Teaser / badges */}
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-5">
            <p className="text-sm text-neutral-400">🖊️ Publish instantly</p>
            <p className="mt-1 text-neutral-300">Markdown &amp; rich editor support</p>
          </div>
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-5">
            <p className="text-sm text-neutral-400">🧠 Curated discovery</p>
            <p className="mt-1 text-neutral-300">Smart topic recommendations</p>
          </div>
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-5">
            <p className="text-sm text-neutral-400">📈 Grow your audience</p>
            <p className="mt-1 text-neutral-300">Insights &amp; engagement stats</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-800/80 text-center py-6 text-neutral-500 text-sm">
        © {new Date().getFullYear()} xBlog — Built for Creators ✍️
      </footer>
    </div>
  );
}

/* ====== App Routes ====== */
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/post/:id" element={<PostDetails />} />
      <Route path="/topics" element={<Topics />} />
      <Route path="/myprofile" element={<MyProfile />} />
       <Route path="/user/:id" element={<UserProfile />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/change-password" element={<ChangePassword />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
    </Routes>
  );
}






export default App;
