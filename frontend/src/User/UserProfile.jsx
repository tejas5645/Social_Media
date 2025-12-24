import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../axiosInstance";
import { getCurrentUser } from "../authHelper";
import Layout from "../Layout";

function UserProfile() {
  const { id } = useParams(); // user ID from URL
  const navigate = useNavigate();
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const loggedUser = getCurrentUser();
    setCurrentUser(loggedUser);
    fetchUserProfile();
  }, [id]);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(`/users/getUserById/${id}`);
      setUserProfile(res.data);
    } catch (error) {
      console.error("Error fetching user profile:", error);
      alert("Failed to load user details");
    } finally {
      setLoading(false);
    }
  };

  // 🫱 Follow / Unfollow using new API endpoints
  const handleFollowToggle = async () => {
    if (!userProfile || !currentUser) return;

    const followingUserId = userProfile.user.userid;
    const isFollowed = userProfile.isFollowedByLoginUser;

    try {
      setFollowLoading(true);

      if (isFollowed) {
        // 🔹 Unfollow API
        await axiosInstance.post("/followers/removefollowing", {
          followingUserId,
        });
      } else {
        // 🔹 Follow API
        await axiosInstance.post("/followers/addfollowing", {
          followingUserId,
        });
      }

      // ✅ Instantly update UI without re-fetch
      setUserProfile((prev) => ({
        ...prev,
        user: {
          ...prev.user,
          followers: isFollowed
            ? Math.max((prev.user.followers || 1) - 1, 0)
            : (prev.user.followers || 0) + 1,
        },
        isFollowedByLoginUser: !isFollowed,
      }));
    } catch (error) {
      console.error("Error updating follow status:", error);
      alert("Failed to update follow/unfollow status");
    } finally {
      setFollowLoading(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center text-white bg-black">
        Loading user profile...
      </div>
    );

  if (!userProfile)
    return (
      <div className="min-h-screen flex justify-center items-center text-red-400 bg-black">
        User not found.
      </div>
    );

  const { user, isFollowedByLoginUser, posts } = userProfile;

  return (
    <Layout>
      <div className="min-h-screen bg-black text-white py-10 px-5">
        <div className="max-w-4xl mx-auto">
          {/* 👤 User Info Card */}
          <div className="bg-neutral-950 rounded-2xl border border-neutral-800 shadow-lg p-8 mb-10">
            <button
              onClick={() => navigate(-1)}
              className="text-blue-400 hover:underline mb-5"
            >
              ← Back
            </button>

            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-blue-400 mb-2">
                {user.username}
              </h2>
              <p className="text-neutral-400">{user.email}</p>
              <p className="text-sm text-neutral-500 mt-1">
                Joined: {new Date(user.createdat).toLocaleDateString()}
              </p>
            </div>

            <div className="flex justify-around items-center mb-6">
              <div className="text-center">
                <p className="text-2xl font-semibold text-blue-300">
                  {user.followers || 0}
                </p>
                <p className="text-neutral-400 text-sm">Followers</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold text-blue-300">
                  {user.following || 0}
                </p>
                <p className="text-neutral-400 text-sm">Following</p>
              </div>
            </div>

            {/* 🟢 Follow / 🔴 Unfollow */}
            {currentUser && currentUser.UserId !== user.userid && (
              <button
                disabled={followLoading}
                onClick={handleFollowToggle}
                className={`w-full py-2 rounded-lg font-semibold transition ${
                  isFollowedByLoginUser
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {followLoading
                  ? "Processing..."
                  : isFollowedByLoginUser
                  ? "Unfollow"
                  : "Follow"}
              </button>
            )}
          </div>

          {/* 📰 User's Posts */}
          <div>
            <h3 className="text-2xl font-bold text-blue-400 mb-6 text-center">
              {user.username}'s Posts
            </h3>

            {posts && posts.length > 0 ? (
              <div className="flex flex-col gap-6">
                {posts.map((post) => (
                  <div
                    key={post.postid}
                    onClick={() => navigate(`/post/${post.postid}`)}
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
                          {post.description || post.content?.substring(0, 120)}...
                        </p>
                      </div>

                      <div className="flex justify-between items-center mt-3 text-xs text-neutral-500">
                        <span>
                          ❤️{" "}
                          <span className="text-neutral-300">
                            {post.likes || 0}
                          </span>
                        </span>
                        <span>
                          💬{" "}
                          <span className="text-neutral-300">
                            {post.comments || 0}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-neutral-500 text-center">
                No posts yet by {user.username}.
              </p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default UserProfile;
