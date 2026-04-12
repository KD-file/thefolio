// frontend/src/pages/ProfilePage.js
import { useState, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

const ProfilePage = () => {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [pic, setPic] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [curPw, setCurPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPic(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfile = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");
    setLoading(true);

    const fd = new FormData();
    fd.append("name", name);
    fd.append("bio", bio);
    if (pic) fd.append("profilePic", pic);

    try {
      const { data } = await API.put("/auth/profile", fd);
      setUser(data);
      setMsg("Profile updated successfully!");
      setImagePreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      setError(err.response?.data?.message || "Error updating profile");
    } finally {
      setLoading(false);
    }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");
    setLoading(true);

    try {
      await API.put("/auth/change-password", {
        currentPassword: curPw,
        newPassword: newPw,
      });
      setMsg("Password changed successfully!");
      setCurPw("");
      setNewPw("");
    } catch (err) {
      setError(err.response?.data?.message || "Error changing password");
    } finally {
      setLoading(false);
    }
  };

  // UPDATED: Use environment variable for profile picture URL
  const picSrc = user?.profilePic
    ? `${
        process.env.REACT_APP_BACKEND_URL || "http://localhost:5000"
      }/uploads/${user.profilePic}`
    : "/assets/default-avatar.png";

  return (
    <main>
      <section
        className="section"
        style={{ maxWidth: "800px", margin: "0 auto" }}
      >
        <h1>My Profile</h1>

        {/* Profile Picture */}
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div
            style={{
              width: "150px",
              height: "150px",
              borderRadius: "50%",
              overflow: "hidden",
              margin: "0 auto",
              border: "3px solid var(--accent-color)",
            }}
          >
            <img
              src={imagePreview || picSrc}
              alt="Profile"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <p style={{ marginTop: "10px", color: "var(--muted-text)" }}>
            Member since:{" "}
            {user?.createdAt
              ? new Date(user.createdAt).toLocaleDateString()
              : "Recently"}
          </p>
        </div>

        {msg && (
          <div
            style={{
              background: "rgba(16, 185, 129, 0.2)",
              color: "#10b981",
              padding: "10px",
              borderRadius: "5px",
              marginBottom: "20px",
              textAlign: "center",
            }}
          >
            {msg}
          </div>
        )}

        {error && (
          <div
            style={{
              background: "rgba(220, 38, 38, 0.2)",
              color: "#dc2626",
              padding: "10px",
              borderRadius: "5px",
              marginBottom: "20px",
              textAlign: "center",
            }}
          >
            {error}
          </div>
        )}

        <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
          {/* Edit Profile Section */}
          <div style={{ flex: 1 }}>
            <h2>Edit Profile</h2>
            <form onSubmit={handleProfile}>
              <label>Display Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Display name"
                required
              />

              <label>Bio</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell us about your gaming interests..."
                rows={4}
                style={{ resize: "vertical" }}
              />

              <label>Profile Picture</label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              <small
                style={{
                  color: "var(--muted-text)",
                  display: "block",
                  marginTop: "5px",
                }}
              >
                Upload a square image for best results (JPG, PNG, GIF)
              </small>

              <button
                type="submit"
                className="theme-toggle"
                style={{ marginTop: "15px", width: "100%", fontWeight: "bold" }}
                disabled={loading}
              >
                {loading ? "Saving..." : "Save Profile"}
              </button>
            </form>
          </div>

          {/* Change Password Section */}
          <div style={{ flex: 1 }}>
            <h2>Change Password</h2>
            <form onSubmit={handlePassword}>
              <label>Current Password</label>
              <input
                type="password"
                placeholder="Enter current password"
                value={curPw}
                onChange={(e) => setCurPw(e.target.value)}
                required
              />

              <label>New Password (min 6 characters)</label>
              <input
                type="password"
                placeholder="Enter new password"
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                required
                minLength={6}
              />

              <button
                type="submit"
                className="theme-toggle"
                style={{ marginTop: "15px", width: "100%", fontWeight: "bold" }}
                disabled={loading}
              >
                {loading ? "Changing..." : "Change Password"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer>
        <p>Contact: example@email.com | © 2026 My Gaming World</p>
      </footer>
    </main>
  );
};

export default ProfilePage;
