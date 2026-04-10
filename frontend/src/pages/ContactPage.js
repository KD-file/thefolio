// frontend/src/pages/ContactPage.js
import React, { useState } from "react";
import API from "../api/axios";

const ContactPage = () => {
  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Validation Logic
  const handleSubmit = async (e) => {
    e.preventDefault();
    let formErrors = {};

    if (!formData.name) formErrors.name = "Name is required";
    if (!formData.email) formErrors.email = "Email is required";
    if (!formData.message) formErrors.message = "Message is required";

    if (Object.keys(formErrors).length === 0) {
      setErrors({});
      setError("");

      try {
        // Send message to backend
        await API.post("/contact", {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        });

        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        console.log("Message sent:", formData);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to send message. Please try again."
        );
        setSubmitted(false);
      }
    } else {
      setErrors(formErrors);
      setSubmitted(false);
    }
  };

  return (
    <main>
      <section className="section">
        <div
          style={{
            display: "flex",
            gap: "40px",
            flexWrap: "wrap",
            marginTop: "30px",
          }}
        >
          {/* CONTACT FORM */}
          <div style={{ flex: "1", minWidth: "300px" }}>
            <h1>Contact Me</h1>

            {submitted && (
              <div
                style={{
                  background: "lightgray",
                  color: "black",
                  padding: "10px",
                  borderRadius: "5px",
                  marginBottom: "20px",
                  textAlign: "center",
                }}
              >
                Thank you! Your message was sent successfully.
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
                ❌ {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              style={{ marginTop: "20px", textAlign: "left" }}
            >
              <label>Name:</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
              {errors.name && (
                <p style={{ color: "red", fontSize: "0.8rem" }}>
                  {errors.name}
                </p>
              )}

              <label>Email:</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
              {errors.email && (
                <p style={{ color: "red", fontSize: "0.8rem" }}>
                  {errors.email}
                </p>
              )}

              <label>Message:</label>
              <textarea
                rows="4"
                placeholder="Your message here..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              ></textarea>
              {errors.message && (
                <p style={{ color: "red", fontSize: "0.8rem" }}>
                  {errors.message}
                </p>
              )}

              <button
                type="submit"
                className="theme-toggle"
                style={{
                  marginTop: "15px",
                  width: "100%",
                  fontWeight: "bold",
                  fontSize: "15px",
                }}
              >
                Send Message
              </button>
            </form>
          </div>

          {/* MAP PLACEHOLDER */}
          <div style={{ flex: "1", minWidth: "300px" }}>
            <h2>My Location</h2>
            <div
              style={{
                marginTop: "50px",
                width: "100%",
                height: "300px",
                background: "#334155",
                borderRadius: "15px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src="/assets/map.png"
                alt="map placeholder"
                style={{ width: "100%", borderRadius: "15px" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* RESOURCES TABLE */}
      <section className="section">
        <h2>Gaming Resources</h2>
        <table
          style={{
            width: "100%",
            marginTop: "20px",
            borderCollapse: "collapse",
            textAlign: "left",
          }}
        >
          <thead>
            <tr style={{ borderBottom: "2px solid var(--accent-color)" }}>
              <th style={{ padding: "10px" }}>Resource Name</th>
              <th style={{ padding: "10px" }}>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td
                style={{ padding: "10px", borderBottom: "1px solid #334155" }}
              >
                PCPartPicker
              </td>
              <td
                style={{ padding: "10px", borderBottom: "1px solid #334155" }}
              >
                The best tool for planning your next gaming PC build.
              </td>
            </tr>
            <tr>
              <td
                style={{ padding: "10px", borderBottom: "1px solid #334155" }}
              >
                Discord
              </td>
              <td
                style={{ padding: "10px", borderBottom: "1px solid #334155" }}
              >
                Essential app for communication with your gaming squad.
              </td>
            </tr>
            <tr>
              <td
                style={{ padding: "10px", borderBottom: "1px solid #334155" }}
              >
                Steam
              </td>
              <td
                style={{ padding: "10px", borderBottom: "1px solid #334155" }}
              >
                The ultimate platform for playing and discussing games.
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <div style={{ marginTop: "20px", textAlign: "left" }}>
        <ul style={{ marginTop: "10px", marginLeft: "160px" }}>
          <h3>External Links</h3>
          <li>
            <a
              href="https://www.ign.com"
              target="_blank"
              rel="noreferrer"
              style={{ color: "var(--accent-color)" }}
            >
              IGN - Game News
            </a>
          </li>
          <li>
            <a
              href="https://www.twitch.tv"
              target="_blank"
              rel="noreferrer"
              style={{ color: "var(--accent-color)" }}
            >
              Twitch - Live Streams
            </a>
          </li>
        </ul>
      </div>

      <footer>
        <p>Contact: example@email.com | © 2026 My Gaming World</p>
      </footer>
    </main>
  );
};

export default ContactPage;
