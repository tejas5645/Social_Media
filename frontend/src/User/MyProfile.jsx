import { useEffect, useState } from "react";
import axiosInstance from "../axiosInstance";
import { useNavigate } from "react-router-dom";

function MyProfile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch profile data
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        const res = await axiosInstance.get("/users/myprofile", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        });

        console.log("🔹 Fetched profile data:", res.data);

        setProfile(res.data);
        
      } catch (err) {
        console.error("Failed to load profile:", err);
        alert("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#0f172a] text-white">
        <p>Loading your profile...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#0f172a] text-red-400">
        <p>Profile data not available.</p>
      </div>
    );
  }

  const { user, posts } = profile;

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "#e2e8f0",
        fontFamily: "Inter, system-ui, sans-serif",
        padding: "40px 20px",
      }}
    >
      {/* Header */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "40px",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            fontWeight: "700",
            color: "#60a5fa",
          }}
        >
          👤 My Profile
        </h1>
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            padding: "10px 16px",
            backgroundColor: "#3b82f6",
            border: "none",
            borderRadius: "8px",
            color: "white",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Back to Dashboard
        </button>
      </header>

      {/* User Info */}
      <div
        style={{
          backgroundColor: "#1e293b",
          borderRadius: "12px",
          padding: "25px",
          boxShadow: "0 4px 14px rgba(0,0,0,0.4)",
          marginBottom: "40px",
          border: "1px solid rgba(255,255,255,0.08)",
          maxWidth: "800px",
          margin: "0 auto 40px auto",
        }}
      >
        <h2 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "10px" }}>
          {user.username}
        </h2>
        <p style={{ color: "#94a3b8", marginBottom: "8px" }}>{user.email}</p>
        <div style={{ display: "flex", gap: "20px", marginTop: "10px" }}>
          <p>
            <strong style={{ color: "#60a5fa" }}>{user.followers}</strong> Followers
          </p>
          <p>
            <strong style={{ color: "#60a5fa" }}>{user.following}</strong> Following
          </p>
        </div>
      </div>

      {/* Posts Section */}
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <h2
          style={{
            fontSize: "22px",
            fontWeight: "700",
            color: "#f1f5f9",
            marginBottom: "20px",
          }}
        >
          ✍️ My Posts
        </h2>

        {posts && posts.length > 0 ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            {posts.map((post) => (
              <div
                key={post.postid}
                onClick={() => navigate(`/post/${post.postid}`)}
                style={{
                  backgroundColor: "#1e293b",
                  borderRadius: "12px",
                  padding: "20px",
                  display: "flex",
                  gap: "20px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 24px rgba(59,130,246,0.3)";
                  e.currentTarget.style.border =
                    "1px solid rgba(59,130,246,0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 14px rgba(0, 0, 0, 0.4)";
                  e.currentTarget.style.border =
                    "1px solid rgba(255,255,255,0.08)";
                }}
              >
                {post.image && (
                  <img
                    src={post.image}
                    alt={post.title}
                    style={{
                      width: "160px",
                      height: "110px",
                      borderRadius: "10px",
                      objectFit: "cover",
                      flexShrink: 0,
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  />
                )}
                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      margin: "0 0 8px 0",
                      fontSize: "20px",
                      color: "#f1f5f9",
                      fontWeight: "600",
                    }}
                  >
                    {post.title}
                  </h3>
                  <p
                    style={{
                      margin: "0 0 12px 0",
                      color: "#cbd5e1",
                      fontSize: "15px",
                      lineHeight: "1.6",
                    }}
                  >
                    {post.description?.substring(0, 120)}...
                  </p>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "#94a3b8",
                    }}
                  >
                    ❤️ {post.likes} Likes · 💬 {post.comments} Comments
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: "#94a3b8" }}>You haven't added any posts yet.</p>
        )}
      </div>
    </div>
  );
}

export default MyProfile;
