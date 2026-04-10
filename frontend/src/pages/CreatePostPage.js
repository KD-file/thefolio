// frontend/src/pages/CreatePostPage.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";
// Removed useAuth import since user is not used
import API from "../api/axios";

const CreatePostPage = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  // Removed: const { user } = useAuth();
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const fd = new FormData();
    fd.append("title", title);
    fd.append("body", body);
    if (image) fd.append("image", image);

    try {
      const { data } = await API.post("/posts", fd);
      navigate(`/posts/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to publish post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <section
        className="section"
        style={{ maxWidth: "800px", margin: "0 auto" }}
      >
        <h1>Write a New Post</h1>
        <p style={{ marginBottom: "20px", color: "var(--muted-text)" }}>
          Share your gaming experiences, tips, or stories with the community!
        </p>

        {error && (
          <div
            style={{
              background: "rgba(220, 38, 38, 0.2)",
              color: "#dc2626",
              padding: "10px",
              borderRadius: "5px",
              marginBottom: "20px",
            }}
          >
            {error}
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

          <label>Upload Image (Optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ marginBottom: "10px" }}
          />

          {imagePreview && (
            <div style={{ marginTop: "10px", marginBottom: "15px" }}>
              <p style={{ fontSize: "0.9rem", marginBottom: "5px" }}>
                Image Preview:
              </p>
              <img
                src={imagePreview}
                alt="Preview"
                style={{
                  maxWidth: "100%",
                  maxHeight: "200px",
                  borderRadius: "10px",
                  border: "1px solid #334155",
                }}
              />
            </div>
          )}

          <button
            type="submit"
            className="theme-toggle"
            style={{
              marginTop: "20px",
              width: "100%",
              padding: "15px",
              fontWeight: "bold",
              fontSize: "20px",
            }}
            disabled={loading}
          >
            {loading ? "Publishing..." : "Post"}
          </button>
        </form>
      </section>

      <footer>
        <p>Contact: example@email.com | © 2026 My Gaming World</p>
      </footer>
    </main>
  );
};

export default CreatePostPage;
