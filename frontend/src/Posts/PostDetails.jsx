import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../axiosInstance";

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [postData, setPostData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [likeLoading, setLikeLoading] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [replies, setReplies] = useState({});
  const [loadingReplies, setLoadingReplies] = useState({});
  const [replyInputs, setReplyInputs] = useState({});

  // 🔹 Fetch Post Details
  const fetchPost = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(`/posts/getPostById/${id}`);
      setPostData(res.data);
    } catch (error) {
      console.error("Error loading post:", error);
      alert("Failed to load post details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  // ❤️ Like / Unlike
  const handleLike = async () => {
    if (!postData) return;
    const postId = Number(postData.post.postid);

    try {
      setLikeLoading(true);

      if (postData.isLikedByUser) {
        await axiosInstance.put("/likes/removeLike", { postId });
        setPostData((prev) => ({
          ...prev,
          post: { ...prev.post, likes: (prev.post.likes ?? 1) - 1 },
          isLikedByUser: false,
        }));
      } else {
        await axiosInstance.post("/likes/addLike", { postId });
        setPostData((prev) => ({
          ...prev,
          post: { ...prev.post, likes: (prev.post.likes ?? 0) + 1 },
          isLikedByUser: true,
        }));
      }
    } catch (err) {
      console.error("Error liking/unliking:", err);
      alert("Failed to update like status.");
    } finally {
      setLikeLoading(false);
    }
  };

  // 💬 Fetch Comments
  const fetchComments = async () => {
    try {
      setCommentsLoading(true);
      const res = await axiosInstance.get(`/comments/getComments/${id}`);
      setComments(res.data.comments || []);
    } catch (error) {
      console.error("Error fetching comments:", error);
      alert("Failed to load comments");
    } finally {
      setCommentsLoading(false);
    }
  };

  // 🔄 Toggle Comments Visibility
  const toggleComments = async () => {
    if (!showComments) await fetchComments();
    setShowComments(!showComments);
  };

  // ➕ Add New Comment
  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      await axiosInstance.post("/comments/addcomment", {
        postId: postData.post.postid,
        comment: newComment,
      });

      await fetchComments();
      setNewComment("");
      setPostData((prev) => ({
        ...prev,
        post: { ...prev.post, comments: (prev.post.comments ?? 0) + 1 },
      }));
    } catch (err) {
      console.error("Error adding comment:", err);
      alert("Failed to add comment");
    }
  };

  // 💬 Fetch Replies
  const handleShowReplies = async (commentId) => {
    if (replies[commentId]) {
      setReplies((prev) => {
        const copy = { ...prev };
        delete copy[commentId];
        return copy;
      });
      return;
    }

    try {
      setLoadingReplies((prev) => ({ ...prev, [commentId]: true }));
      const res = await axiosInstance.get(`/comments/getCommentsReply/${commentId}`);
      const replyList = res.data?.commentReply || res.data?.replies || [];
      setReplies((prev) => ({
        ...prev,
        [commentId]: replyList,
      }));
    } catch (error) {
      console.error(`Error fetching replies for comment ${commentId}:`, error);
      alert("Failed to load replies");
    } finally {
      setLoadingReplies((prev) => ({ ...prev, [commentId]: false }));
    }
  };

  // 🗨️ Add Reply
  const handleAddReply = async (commentId, toUserId) => {
    const replyText = replyInputs[commentId];
    if (!replyText?.trim()) return;

    try {
      await axiosInstance.post("/comments/addCommentReply", {
        ToUserId: toUserId,
        comment: replyText,
        commentId,
      });

      const res = await axiosInstance.get(`/comments/getCommentsReply/${commentId}`);
      const replyList = res.data?.commentReply || res.data?.replies || [];
      setReplies((prev) => ({
        ...prev,
        [commentId]: replyList,
      }));

      setReplyInputs((prev) => {
        const copy = { ...prev };
        delete copy[commentId];
        return copy;
      });
    } catch (error) {
      console.error("Error adding reply:", error);
      alert("Failed to post reply");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center bg-black text-white">
        Loading post...
      </div>
    );

  if (!postData)
    return (
      <div className="min-h-screen flex justify-center items-center bg-black text-red-400">
        Post not found.
      </div>
    );

  const { post, isLikedByUser } = postData;
  const likesCount = post?.likes ?? 0;

  return (
    <div className="min-h-screen bg-black text-white font-inter py-10 px-5">
      {/* Header */}
      <div className="flex justify-between items-center max-w-5xl mx-auto mb-6">
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-blue-600 hover:bg-blue-700 transition px-4 py-2 rounded-lg font-semibold"
        >
          ← Back
        </button>
        <h1 className="text-2xl font-bold text-blue-400">📰 Post Details</h1>
      </div>

      {/* Post Card */}
      <div className="bg-neutral-950 max-w-5xl mx-auto rounded-2xl shadow-lg border border-neutral-800 p-6">
        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-72 object-cover rounded-xl mb-5 border border-neutral-800"
          />
        )}

        <h2 className="text-3xl font-bold mb-2 text-white">{post.title}</h2>
        <p className="text-sm text-neutral-500 mb-4">
          By{" "}
          <span className="text-blue-400 font-medium cursor-pointer hover:underline">
            {post.username}
          </span>{" "}
          · {new Date(post.created_at).toLocaleDateString()}
        </p>

        <p className="text-neutral-200 text-lg leading-relaxed mb-6">
          {post.content}
        </p>

        {/* ❤️ Like + 💬 Comments */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleLike}
            disabled={likeLoading}
            className={`text-2xl transition transform ${
              isLikedByUser
                ? "text-red-500 scale-110"
                : "text-neutral-400 hover:text-red-400"
            }`}
          >
            {isLikedByUser ? "❤️" : "🤍"}
          </button>
          <span className="text-neutral-300 font-semibold">{likesCount}</span>

          <button
            onClick={toggleComments}
            className="text-neutral-400 hover:text-blue-400 text-lg transition"
          >
            💬 {post.comments ?? 0} Comments
          </button>
        </div>
      </div>

      {/* 💬 Comments Section */}
      {showComments && (
        <div className="max-w-5xl mx-auto mt-8 bg-neutral-950 rounded-2xl border border-neutral-800 p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-blue-400 mb-4">💬 Comments</h3>

          {commentsLoading ? (
            <p className="text-neutral-400">Loading comments...</p>
          ) : comments.length === 0 ? (
            <p className="text-neutral-500">No comments yet.</p>
          ) : (
            <div className="flex flex-col gap-5">
              {comments.map((c) => (
                <div
                  key={c.postcommentsid}
                  className="bg-black p-4 rounded-xl border border-neutral-800 hover:border-blue-600 transition"
                >
                  <div className="flex justify-between mb-2">
                    <strong className="text-blue-400">{c.username || "User"}</strong>
                    <small className="text-neutral-500">
                      {new Date(c.created_at).toLocaleString()}
                    </small>
                  </div>
                  <p className="text-neutral-200">{c.comment}</p>

                  {/* 🔹 View Replies + Reply Button */}
                  <div className="flex items-center gap-4 mt-2">
                    <button
                      onClick={() => handleShowReplies(c.postcommentsid)}
                      className="text-blue-400 hover:underline text-sm"
                    >
                      {replies[c.postcommentsid]
                        ? "Hide Replies ▲"
                        : "View Replies ▼"}
                    </button>

                    <button
                      onClick={() =>
                        setReplyInputs((prev) => {
                          const copy = { ...prev };
                          if (copy[c.postcommentsid] !== undefined) {
                            delete copy[c.postcommentsid];
                          } else {
                            copy[c.postcommentsid] = "";
                          }
                          return copy;
                        })
                      }
                      className="text-sm text-green-400 hover:underline"
                    >
                      💬 Reply
                    </button>
                  </div>

                  {/* ✏️ Reply Input */}
                  {replyInputs[c.postcommentsid] !== undefined && (
                    <div className="mt-3 ml-4">
                      <textarea
                        placeholder={`Reply to ${c.username}`}
                        value={replyInputs[c.postcommentsid]}
                        onChange={(e) =>
                          setReplyInputs((prev) => ({
                            ...prev,
                            [c.postcommentsid]: e.target.value,
                          }))
                        }
                        className="w-full bg-black text-white border border-neutral-800 rounded-xl p-2 text-sm focus:outline-none focus:border-blue-600 transition"
                      />
                      <button
                        onClick={() => handleAddReply(c.postcommentsid, c.userid)}
                        className="mt-2 bg-green-600 hover:bg-green-700 transition px-3 py-1 rounded-lg text-sm font-semibold"
                      >
                        Send
                      </button>
                    </div>
                  )}

                  {/* Replies Section */}
                  {loadingReplies[c.postcommentsid] ? (
                    <p className="text-neutral-500 mt-2">Loading replies...</p>
                  ) : (
                    replies[c.postcommentsid] && (
                      <div className="mt-3 ml-6 border-l border-neutral-800 pl-4">
                        {replies[c.postcommentsid].length > 0 ? (
                          replies[c.postcommentsid].map((r) => (
                            <div
                              key={r.commentsreplyid}
                              className="mb-3 bg-black p-3 rounded-lg border border-neutral-800"
                            >
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-blue-300 font-medium text-sm">
                                  {r.username || "User"}
                                </span>
                                <small className="text-neutral-500 text-xs">
                                  {new Date(r.created_at).toLocaleString()}
                                </small>
                              </div>
                              <p className="text-neutral-300 text-sm">
                                {r.reply || r.comment}
                              </p>
                            </div>
                          ))
                        ) : (
                          <p className="text-neutral-600 text-sm">No replies yet.</p>
                        )}
                      </div>
                    )
                  )}
                </div>
              ))}
            </div>
          )}

          {/* ➕ Add Comment */}
          <form onSubmit={handleAddComment} className="mt-8">
            <textarea
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="w-full bg-black text-white border border-neutral-800 rounded-xl p-3 min-h-[90px] resize-none focus:outline-none focus:border-blue-600 transition"
            />
            <button
              type="submit"
              className="mt-3 bg-blue-600 hover:bg-blue-700 transition px-5 py-2 rounded-lg font-semibold"
            >
              Post Comment
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default PostDetail;