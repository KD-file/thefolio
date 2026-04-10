// frontend/src/pages/EditPostPage.js
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

const EditPostPage = () => {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [image, setImage] = useState(null);
  const [existingImage, setExistingImage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/posts/${id}`)
      .then((res) => {
        // Check if user owns the post or is admin
        if (res.data.author?._id !== user?._id && user?.role !== "admin") {
          navigate("/home");
          return;
        }
        setTitle(res.data.title);
        setBody(res.data.body);
        setExistingImage(res.data.image || "");
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch post:", err);
        navigate("/home");
      });
  }, [id, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const fd = new FormData();
    fd.append("title", title);
    fd.append("body", body);
    if (image) fd.append("image", image);

    try {
      const { data } = await API.put(`/posts/${id}`, fd);
      navigate(`/posts/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update post");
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

  return (
    <main>
      <section
        className="section"
        style={{ maxWidth: "800px", margin: "0 auto" }}
      >
        <h1>Edit Post</h1>
        {error && (
          <p style={{ color: "#ff4d4d", marginBottom: "20px" }}>{error}</p>
        )}

        {existingImage && (
          <div style={{ marginBottom: "20px" }}>
            <p>Current image:</p>
            <img
              src={`http://localhost:5000/uploads/${existingImage}`}
              alt="Current"
              style={{ maxWidth: "200px", borderRadius: "10px" }}
            />
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label>Post Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your post title..."
            required
          />

          <label>Content</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your post here..."
            rows={12}
            required
          />

          {user?.role === "admin" && (
            <div>
              <label>Change Cover Image (Admin only):</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
              />
            </div>
          )}

          <button
            type="submit"
            className="theme-toggle"
            style={{ marginTop: "20px", width: "100%", padding: "15px" }}
          >
            Update Post
          </button>
        </form>
      </section>

      <footer>
        <p>Contact: example@email.com | © 2026 My Gaming World</p>
      </footer>
    </main>
  );
};

export default EditPostPage;
