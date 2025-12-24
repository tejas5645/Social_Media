import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../axiosInstance";
import Layout from "../Layout";
import { getCurrentUser } from "../authHelper";

function Dashboard() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [newPost, setNewPost] = useState({
    title: "",
    description: "",
    content: "",
    image: "",
  });
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    const loggedUser = getCurrentUser();
    setUser(loggedUser);
    fetchLatestPosts();
  }, []);

  // 📰 Fetch Latest Posts
  const fetchLatestPosts = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/posts/getLatestPosts");
      setPosts(res.data.posts || []);
    } catch (error) {
      console.error("Error fetching posts:", error);
      alert("Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  // 🔍 Search (Title → fallback to User)
  const handleSearch = async () => {
    if (!search.trim()) return fetchLatestPosts();

    try {
      setLoading(true);
      const res = await axiosInstance.get(`/posts/searchByTitle/${search}`);
      if (res.data.posts?.length > 0) {
        setPosts(res.data.posts);
      } else {
        try {
          const userRes = await axiosInstance.get(`/users/search/${search}`);
          if (userRes.data?.user) {
            navigate(`/user/${userRes.data.user.userid}`);
            return;
          }
        } catch {
          console.log("No user found");
        }
        setPosts([]);
      }
    } catch (error) {
      console.error("Error searching:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostClick = (postId) => navigate(`/post/${postId}`);

  // ➕ Handle Add Post
  const handleAddPost = async (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.description || !newPost.content) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      setPosting(true);
      await axiosInstance.post("/posts/addPost", newPost);
      alert("Post added successfully!");
      setShowModal(false);
      setNewPost({ title: "", description: "", content: "", image: "" });
      fetchLatestPosts();
    } catch (error) {
      console.error("Error adding post:", error);
      alert("Failed to add post");
    } finally {
      setPosting(false);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-black text-white font-inter relative">
        <main className="w-[90%] max-w-4xl mx-auto py-10">
          {/* 👤 Logged-in User Info */}
          {user ? (
            <div className="mb-6 text-neutral-400">
              <p>
                Logged in as:{" "}
                <span className="text-blue-400 font-semibold">
                  {user.Username || user.email}
                </span>
              </p>
              <p>
                User ID: <span className="text-neutral-300">{user.UserId}</span>
              </p>
            </div>
          ) : (
            <p className="mb-6 text-red-400">Not logged in</p>
          )}

          {/* 🔍 Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <h1 className="text-3xl font-bold text-blue-400 tracking-wide">
              Latest Posts
            </h1>

            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Search posts or users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 text-neutral-200 w-64 focus:outline-none focus:border-blue-500 placeholder-neutral-500"
              />
              <button
                onClick={handleSearch}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Search
              </button>
            </div>
          </div>

          {/* 📰 Posts List */}
          {loading ? (
            <p className="text-neutral-400 text-center mt-10">
              Loading posts...
            </p>
          ) : posts.length === 0 ? (
            <p className="text-neutral-500 text-center mt-10">
              No posts found.
            </p>
          ) : (
            <div className="flex flex-col gap-6">
              {posts.map((post) => (
                <div
                  key={post.postid}
                  onClick={() => handlePostClick(post.postid)}
                  className="bg-neutral-950 border border-neutral-800 rounded-2xl p-5 flex gap-5 cursor-pointer hover:shadow-lg hover:shadow-blue-800/20 hover:border-blue-600 transition-all duration-200"
                >
                  {/* 🖼️ Post Image */}
                  {post.image && (
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-40 h-28 object-cover rounded-xl border border-neutral-800"
                    />
                  )}

                  {/* 🧾 Post Content */}
                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1 line-clamp-1">
                        {post.title}
                      </h3>
                      <p className="text-neutral-400 text-sm line-clamp-2">
                        {post.description || post.content?.substring(0, 100)}...
                      </p>
                    </div>

                    {/* 👤 Author & ❤️ Likes / 💬 Comments */}
                    <div className="flex justify-between items-center mt-3 text-xs text-neutral-500">
                      <span>
                        By{" "}
                        <span
                          className="text-blue-400 font-medium hover:underline cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/user/${post.userid}`);
                          }}
                        >
                          {post.username || "Unknown"}
                        </span>
                      </span>

                      <div className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1">
                          ❤️{" "}
                          <span className="text-neutral-300">
                            {post.likes || 0}
                          </span>
                        </span>
                        <span className="flex items-center gap-1">
                          💬{" "}
                          <span className="text-neutral-300">
                            {post.comments || 0}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>

        {/* ➕ Floating Add Button */}
        <button
          onClick={() => setShowModal(true)}
          className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full w-14 h-14 flex items-center justify-center text-3xl shadow-lg transition"
          title="Create Post"
        >
          +
        </button>

        {/* 🪟 Add Post Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
            <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 w-[90%] max-w-lg shadow-xl">
              <h2 className="text-2xl font-bold text-blue-400 mb-4">
                ✍️ Create New Post
              </h2>
              <form onSubmit={handleAddPost} className="flex flex-col gap-3">
                <input
                  type="text"
                  placeholder="Title"
                  value={newPost.title}
                  onChange={(e) =>
                    setNewPost({ ...newPost, title: e.target.value })
                  }
                  className="bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 text-neutral-200 focus:outline-none focus:border-blue-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={newPost.description}
                  onChange={(e) =>
                    setNewPost({ ...newPost, description: e.target.value })
                  }
                  className="bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 text-neutral-200 focus:outline-none focus:border-blue-500"
                  required
                />
                <textarea
                  placeholder="Content..."
                  value={newPost.content}
                  onChange={(e) =>
                    setNewPost({ ...newPost, content: e.target.value })
                  }
                  className="bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 text-neutral-200 min-h-[120px] resize-none focus:outline-none focus:border-blue-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Image URL (optional)"
                  value={newPost.image}
                  onChange={(e) =>
                    setNewPost({ ...newPost, image: e.target.value })
                  }
                  className="bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 text-neutral-200 focus:outline-none focus:border-blue-500"
                />

                <div className="flex justify-end gap-3 mt-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 bg-neutral-800 text-neutral-400 rounded-lg hover:bg-neutral-700 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={posting}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold"
                  >
                    {posting ? "Posting..." : "Publish"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Dashboard;
