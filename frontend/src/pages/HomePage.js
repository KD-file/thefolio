// frontend/src/pages/HomePage.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const { data } = await API.get("/posts");
      setPosts(data);
    } catch (err) {
      console.error("Failed to fetch posts:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePost = async (postId) => {
    if (
      window.confirm(
        "Are you sure you want to delete this post? This action cannot be undone."
      )
    ) {
      setDeleteLoading(postId);
      try {
        await API.delete(`/posts/${postId}`);
        setPosts(posts.filter((post) => post._id !== postId));
        alert("Post deleted successfully!");
      } catch (err) {
        console.error("Failed to delete post:", err);
        alert(err.response?.data?.message || "Failed to delete post");
      } finally {
        setDeleteLoading(null);
      }
    }
  };

  if (loading) {
    return (
      <main>
        <section className="section">
          <p>Loading posts...</p>
        </section>
      </main>
    );
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to My Gaming Portfolio</h1>
          <p>
            This website is a personal space where I share my passion for
            gaming, my favorite genres, and how games have shaped my life and
            honed my skills.
          </p>

          <h2 style={{ marginTop: "30px" }}>WHY I LOVE GAMING</h2>
          <ul style={{ marginTop: "10px", marginLeft: "20px" }}>
            <li>Improves my strategic thinking</li>
            <li>Helps me relax and enjoy my free time</li>
            <li>Connects me with people around the world</li>
            <li>Enhances my creativity</li>
            <li>Teaches teamwork and patience</li>
          </ul>
        </div>
        <div className="hero-image">
          <img src="/assets/Game.png" alt="Gaming Setup" />
        </div>
      </section>

      {/* Welcome Message for Logged-in Users */}
      {user && (
        <div
          style={{
            background: "rgba(56, 189, 248, 0.1)",
            padding: "15px 20px",
            borderRadius: "10px",
            margin: "0 10% 20px 10%",
            textAlign: "center",
          }}
        >
          <p style={{ margin: 0 }}>
            🎮 Welcome back, <strong>{user.name}</strong>! Ready to share your
            gaming experiences?
          </p>
        </div>
      )}

      {/* Create Post Button - Visible to Logged-in Users */}
      {user && (
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <Link to="/create-post">
            <button
              className="theme-toggle"
              style={{
                padding: "12px 24px",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              Create New Post
            </button>
          </Link>
        </div>
      )}

      {/* Latest Posts Section */}
      <section className="section">
        <h2>Latest Gaming Posts</h2>
        {posts.length === 0 ? (
          <p>No posts yet. Be the first to share your gaming experiences!</p>
        ) : (
          <div className="card-container">
            {posts.map((post) => (
              <div
                key={post._id}
                className="card"
                style={{ position: "relative" }}
              >
                {/* Delete Button - Only visible to Admin */}
                {user?.role === "admin" && (
                  <button
                    onClick={() => handleDeletePost(post._id)}
                    disabled={deleteLoading === post._id}
                    style={{
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      background: "#dc2626",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      padding: "5px 10px",
                      cursor: "pointer",
                      fontSize: "12px",
                      zIndex: 10,
                    }}
                  >
                    {deleteLoading === post._id ? "Deleting..." : "Delete"}
                  </button>
                )}

                {post.image && (
                  <img
                    src={`${
                      process.env.REACT_APP_BACKEND_URL ||
                      "http://localhost:5000"
                    }/uploads/${post.image}`}
                    alt={post.title}
                    style={{
                      width: "100%",
                      borderRadius: "10px",
                      marginBottom: "15px",
                    }}
                  />
                )}
                <h3>{post.title}</h3>
                <p style={{ fontSize: "0.9rem", color: "var(--muted-text)" }}>
                  By {post.author?.name || "Unknown"} •{" "}
                  {new Date(post.createdAt).toLocaleDateString()}
                </p>
                <p>{post.body?.substring(0, 150)}...</p>
                <Link
                  to={`/posts/${post._id}`}
                  style={{
                    color: "var(--accent-color)",
                    textDecoration: "none",
                    fontWeight: "bold",
                  }}
                >
                  Read More →
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Preview Sections (The 3 Cards) */}
      <section className="section">
        <div className="card-container">
          <div className="card">
            <h3>My Story</h3>
            <p>
              Learn how I started gaming and how it became an important part of
              my life.
            </p>
            <Link
              to="/about"
              style={{
                color: "var(--accent-color)",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Read More →
            </Link>
          </div>

          <div className="card">
            <h3>Resources</h3>
            <p>
              Discover websites, tools, and communities that every gamer should
              know.
            </p>
            <Link
              to="/contact"
              style={{
                color: "var(--accent-color)",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              View Tools →
            </Link>
          </div>

          <div className="card">
            <h3>Join Me</h3>
            <p>
              Ready to level up? Register now to stay updated with my latest
              gaming projects.
            </p>
            <Link
              to="/register"
              style={{
                color: "var(--accent-color)",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Sign Up →
            </Link>
          </div>
        </div>
      </section>

      <footer>
        <p>Contact: example@email.com | © 2026 My Gaming World</p>
      </footer>
    </main>
  );
};

export default HomePage;
