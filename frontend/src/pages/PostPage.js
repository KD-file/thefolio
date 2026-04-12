// frontend/src/pages/PostPage.js
import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

const PostPage = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentBody, setCommentBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

  // Wrap fetchPost in useCallback to memoize it
  const fetchPost = useCallback(async () => {
    try {
      const { data } = await API.get(`/posts/${id}`);
      setPost(data);
    } catch (err) {
      setError("Post not found");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  // Wrap fetchComments in useCallback to memoize it
  const fetchComments = useCallback(async () => {
    try {
      const { data } = await API.get(`/comments/${id}`);
      setComments(data);
    } catch (err) {
      console.error("Failed to fetch comments:", err);
    }
  }, [id]);

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [fetchPost, fetchComments]); // Now these are stable dependencies

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentBody.trim()) return;

    try {
      const { data } = await API.post(`/comments/${id}`, { body: commentBody });
      setComments([...comments, data]);
      setCommentBody("");
    } catch (err) {
      console.error("Failed to post comment:", err);
    }
  };

  const deleteComment = async (commentId) => {
    try {
      await API.delete(`/comments/${commentId}`);
      setComments(comments.filter((c) => c._id !== commentId));
    } catch (err) {
      console.error("Failed to delete comment:", err);
    }
  };

  const deletePost = async () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await API.delete(`/posts/${id}`);
        navigate("/home");
      } catch (err) {
        console.error("Failed to delete post:", err);
      }
    }
  };

  if (loading) {
    return (
      <main>
        <section className="section">
          <p>Loading post...</p>
        </section>
      </main>
    );
  }

  if (error || !post) {
    return (
      <main>
        <section className="section">
          <h1>Post Not Found</h1>
          <p>The post you're looking for doesn't exist or has been removed.</p>
          <Link to="/home">← Back to Home</Link>
        </section>
      </main>
    );
  }

  const isAuthor = user?._id === post.author?._id;
  const isAdmin = user?.role === "admin";

  return (
    <main>
      <section className="section">
        <Link
          to="/home"
          style={{ color: "var(--accent-color)", textDecoration: "none" }}
        >
          ← Back to Home
        </Link>

        {post.image && (
          <img
            src={`${
              process.env.REACT_APP_BACKEND_URL || "http://localhost:5000"
            }/uploads/${post.image}`}
            alt={post.title}
            style={{
              width: "100%",
              maxHeight: "400px",
              objectFit: "cover",
              borderRadius: "15px",
              margin: "20px 0",
            }}
          />
        )}

        <h1>{post.title}</h1>
        <p style={{ color: "var(--muted-text)", marginBottom: "20px" }}>
          By {post.author?.name || "Unknown"} •{" "}
          {new Date(post.createdAt).toLocaleDateString()}
        </p>

        <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.8" }}>
          {post.body}
        </div>

        {(isAuthor || isAdmin) && (
          <div style={{ marginTop: "30px", display: "flex", gap: "15px" }}>
            <Link to={`/edit-post/${id}`}>
              <button className="theme-toggle" style={{ fontWeight: "bold" }}>
                Edit Post
              </button>
            </Link>
            <button
              onClick={deletePost}
              className="theme-toggle"
              style={{ background: "#dc2626", fontWeight: "bold" }}
            >
              Delete Post
            </button>
          </div>
        )}
      </section>

      {/* Comments Section */}
      <section
        className="section"
        style={{
          background: "var(--card-color)",
          margin: "0 10%",
          borderRadius: "15px",
        }}
      >
        <h2>Comments ({comments.length})</h2>

        {user ? (
          <form onSubmit={handleComment} style={{ marginBottom: "30px" }}>
            <textarea
              rows="3"
              placeholder="Share your thoughts about this post..."
              value={commentBody}
              onChange={(e) => setCommentBody(e.target.value)}
              style={{ width: "100%", marginBottom: "10px" }}
            />
            <button
              type="submit"
              className="theme-toggle"
              style={{ fontWeight: "bold" }}
            >
              Post Comment
            </button>
          </form>
        ) : (
          <p>
            <Link to="/login" style={{ color: "var(--accent-color)" }}>
              Login
            </Link>{" "}
            to leave a comment.
          </p>
        )}

        {comments.length === 0 ? (
          <p>No comments yet. Be the first to share your thoughts!</p>
        ) : (
          <div>
            {comments.map((comment) => (
              <div
                key={comment._id}
                style={{
                  borderBottom: "1px solid #334155",
                  padding: "15px 0",
                  marginBottom: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <strong>{comment.author?.name || "Unknown"}</strong>
                  <small>
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </small>
                </div>
                <p style={{ marginTop: "8px" }}>{comment.body}</p>
                {(user?._id === comment.author?._id ||
                  user?.role === "admin") && (
                  <button
                    onClick={() => deleteComment(comment._id)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#dc2626",
                      cursor: "pointer",
                      marginTop: "5px",
                    }}
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      <footer>
        <p>Contact: example@email.com | © 2026 My Gaming World</p>
      </footer>
    </main>
  );
};

export default PostPage;
